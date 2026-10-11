import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/router";
import Layout from "@/components/Layout";
import Breadcrumb from "@/components/Breadcrumb";
import ProductCard from "@/components/ProductCard";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import { FiPackage, FiRefreshCw, FiSearch } from "react-icons/fi";
import { useApi, Product, Category } from "@/hooks/useApi";
import api from "@/lib/api";

const Products = () => {
  const { language } = useAppStore();
  const router = useRouter();
  const t = translations[language];
  const isEn = language === "en";

  const { categories, loading: apiLoading, errors, fetchCategories } = useApi();
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [errorProducts, setErrorProducts] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const loading = apiLoading.categories || loadingProducts;
  const error = errors.categories || errorProducts;

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Parse query on mount
  useEffect(() => {
    if (!router.isReady) return;
    const cat = router.query.category as string;

    if (cat && categories.length > 0) {
      const matchedCategory = categories.find(
        (c) => c.slug === cat || c.id.toString() === cat,
      );
      if (matchedCategory) {
        setSelectedCategory(matchedCategory.id.toString());
      } else {
        setSelectedCategory(cat);
      }
    } else if (!cat) {
      setSelectedCategory(null);
    }
  }, [router.isReady, router.query.category, categories]);

  useEffect(() => {
    if (categories.length === 0) fetchCategories();
  }, [categories.length]);

  const normalizeItem = (item: any) => (item ? { ...item, id: item.id ?? item._id } : null);

  const fallbackProducts: Product[] = [
    {
      id: 1,
      name_en: "Organic Dried Peppermint Leaves",
      name_ar: "أوراق نعناع فلفلي عضوي مجفف",
      description_en: "Egypt's finest whole and cut aromatic peppermint.",
      description_ar: "أوراق نعناع عطرية كاملة ومجروشة فائقة الجودة.",
      short_description_en: "Egypt's finest whole and cut aromatic peppermint.",
      short_description_ar: "أوراق نعناع عطرية كاملة ومجروشة فائقة الجودة.",
      category: { id: 1, slug: "herbs", name_en: "Herbs", name_ar: "أعشاب" },
      image: "/assets/images/feature-herbs1.jpg",
    },
    {
      id: 2,
      name_en: "Sweet Fennel Seeds",
      name_ar: "بذور الشمر العضوية الحلوة",
      description_en: "Cleaned whole organic seeds with intense aroma.",
      description_ar: "بذور شمر كاملة عالية النقاوة والعطرية.",
      short_description_en: "Cleaned whole organic seeds with intense aroma.",
      short_description_ar: "بذور شمر كاملة عالية النقاوة والعطرية.",
      category: { id: 2, slug: "seeds", name_en: "Seeds", name_ar: "بذور" },
      image: "/assets/images/choose-herbs1.jpg",
    },
    {
      id: 3,
      name_en: "Golden Chamomile Flowers",
      name_ar: "زهور البابونج الذهبية",
      description_en: "Sun-dried whole chamomile heads for herbal teas.",
      description_ar: "أزهار بابونج كاملة مجففة طبيعياً لشاي الأعشاب.",
      short_description_en: "Sun-dried whole chamomile heads for herbal teas.",
      short_description_ar: "أزهار بابونج كاملة مجففة طبيعياً لشاي الأعشاب.",
      category: { id: 1, slug: "herbs", name_en: "Herbs", name_ar: "أعشاب" },
      image: "/assets/images/feature-herbs2.jpg",
    },
    {
      id: 4,
      name_en: "Crushed Basil Leaves",
      name_ar: "أوراق ريحان مجروشة",
      description_en: "Mediterranean aromatic dried basil leaves.",
      description_ar: "ريحان مصري مجفف للتصدير الغذائي.",
      short_description_en: "Mediterranean aromatic dried basil leaves.",
      short_description_ar: "ريحان مصري مجفف للتصدير الغذائي.",
      category: { id: 1, slug: "herbs", name_en: "Herbs", name_ar: "أعشاب" },
      image: "/assets/images/choose-herbs2.jpg",
    },
    {
      id: 5,
      name_en: "Whole Anise Seeds",
      name_ar: "بذور اليانسون الكاملة",
      description_en: "Export-grade sorted seeds for pharmaceutical & culinary.",
      description_ar: "بذور يانسون للتصدير الطبي والغذائي.",
      short_description_en: "Export-grade sorted seeds for pharmaceutical & culinary.",
      short_description_ar: "بذور يانسون للتصدير الطبي والغذائي.",
      category: { id: 2, slug: "seeds", name_en: "Seeds", name_ar: "بذور" },
      image: "/assets/images/choose-herbs3.jpg",
    },
    {
      id: 6,
      name_en: "Egyptian Thyme Leaves",
      name_ar: "أوراق الزعتر المصري",
      description_en: "Cleaned aromatic leaves with high essential oil content.",
      description_ar: "زعتر مصري غني بالزيوت الأساسية.",
      short_description_en: "Cleaned aromatic leaves with high essential oil content.",
      short_description_ar: "زعتر مصري غني بالزيوت الأساسية.",
      category: { id: 1, slug: "herbs", name_en: "Herbs", name_ar: "أعشاب" },
      image: "/assets/images/feature-herbs3.jpg",
    },
  ];

  const fetchProducts = useCallback(async () => {
    setLoadingProducts(true);
    setErrorProducts(false);
    try {
      const params = selectedCategory ? { category_id: selectedCategory } : {};
      const response = await api.get("/products", { params });
      const data = response.data?.data || response.data || [];
      if (Array.isArray(data) && data.length > 0) {
        setProducts(data.map(normalizeItem).filter(Boolean));
      } else {
        setProducts(fallbackProducts);
      }
    } catch {
      setProducts(fallbackProducts);
      setErrorProducts(false);
    } finally {
      setLoadingProducts(false);
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (router.isReady) {
      fetchProducts();
    }
  }, [fetchProducts, router.isReady]);

  const handleCategoryClick = useCallback(
    (id: string | null) => {
      if (id) {
        const category = categories.find((c) => c.id.toString() === id);
        if (category && category.slug) {
          router.push(`/products?category=${category.slug}`, undefined, { shallow: true });
        } else {
          router.push(`/products?category=${id}`, undefined, { shallow: true });
        }
      } else {
        router.push("/products", undefined, { shallow: true });
      }
    },
    [router, categories],
  );

  const filteredProducts = products.filter((p) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    const name = (isEn ? p.name_en : p.name_ar) || "";
    const desc = (isEn ? p.description_en : p.description_ar) || "";
    return name.toLowerCase().includes(q) || desc.toLowerCase().includes(q);
  });

  return (
    <Layout title={isEn ? "Products - Kingdom Spices Herbs" : "المنتجات - كينجدوم سبايسز هيربس"}>
      
      {/* ── Modern Breadcrumb Area ── */}
      <Breadcrumb
        title={isEn ? "Products" : "منتجاتنا"}
        currentPage={isEn ? "Products" : "المنتجات"}
      />

      {/* ── Products & Categories Section ── */}
      <section className="py-20 lg:py-28 bg-[#FBFAF6] dark:bg-[#0c140e] min-h-[70vh]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-12">
          
          {/* Top Controls: Search & Category Pills */}
          <div className="flex flex-col items-center gap-6 mb-16">
            
            {/* Modern Search Bar */}
            <div className="w-full max-w-md relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isEn ? "Search herbs, seeds, spices..." : "ابحث عن الأعشاب والبذور..."}
                className="w-full h-12 pl-12 pr-4 rtl:pr-12 rtl:pl-4 rounded-full bg-white dark:bg-[#152317] border border-neutral-200 dark:border-white/10 text-sm font-['Plus_Jakarta_Sans'] shadow-sm focus:outline-none focus:border-[#1F9D2F] transition-colors"
              />
              <FiSearch className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 text-neutral-400 text-lg" />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                onClick={() => handleCategoryClick(null)}
                className={`px-6 py-2.5 rounded-full font-['Plus_Jakarta_Sans'] text-xs sm:text-sm font-bold transition-all duration-300 shadow-sm ${
                  !selectedCategory
                    ? "bg-[#1F9D2F] text-white shadow-md shadow-[#1F9D2F]/30 scale-105"
                    : "bg-white dark:bg-[#152317] border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-neutral-300 hover:border-[#1F9D2F] hover:text-[#1F9D2F]"
                }`}
              >
                {isEn ? "All Products" : "جميع المنتجات"}
              </button>

              {categories.map((cat) => {
                const isActive = selectedCategory === cat.id?.toString();
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryClick(cat.id.toString())}
                    className={`px-6 py-2.5 rounded-full font-['Plus_Jakarta_Sans'] text-xs sm:text-sm font-bold transition-all duration-300 shadow-sm ${
                      isActive
                        ? "bg-[#1F9D2F] text-white shadow-md shadow-[#1F9D2F]/30 scale-105"
                        : "bg-white dark:bg-[#152317] border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-neutral-300 hover:border-[#1F9D2F] hover:text-[#1F9D2F]"
                    }`}
                  >
                    {isEn ? cat.name_en : cat.name_ar}
                  </button>
                );
              })}
            </div>

            {/* Results Count Tag */}
            <div className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider font-['Plus_Jakarta_Sans']">
              {isEn
                ? `Showing ${filteredProducts.length} Premium Botanical Products`
                : `عرض ${filteredProducts.length} منتجاً نباتياً فاخراً`}
            </div>
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="h-[420px] rounded-3xl bg-white/60 dark:bg-white/5 border border-neutral-200 dark:border-white/10 p-6 animate-pulse"
                />
              ))}
            </div>
          ) : error && filteredProducts.length === 0 ? (
            <div className="rounded-3xl bg-white dark:bg-[#152317] border border-neutral-200 dark:border-white/10 max-w-md mx-auto text-center p-12 shadow-xl">
              <FiPackage className="w-12 h-12 mx-auto text-[#1F9D2F] mb-4" />
              <h3 className="text-xl font-bold mb-2 font-['Outfit']">{t.common.error}</h3>
              <p className="text-sm text-neutral-500 mb-6">{isEn ? "Unable to load products." : "تعذر تحميل المنتجات."}</p>
              <button
                onClick={() => fetchProducts()}
                className="modern-pill-btn"
              >
                <span>{isEn ? "Retry" : "إعادة المحاولة"}</span>
              </button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-3xl bg-white dark:bg-[#152317] border border-neutral-200 dark:border-white/10 max-w-md mx-auto text-center p-12 shadow-xl">
              <FiPackage className="w-12 h-12 mx-auto text-[#1F9D2F] mb-4" />
              <h3 className="text-xl font-bold mb-2 font-['Outfit']">{t.common.noData}</h3>
              <p className="text-sm text-neutral-500">{isEn ? "No products matching your search." : "لا توجد منتجات مطابقة لبحثك."}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={isEn ? product.name_en : product.name_ar}
                  category={
                    (isEn
                      ? product.category?.name_en
                      : product.category?.name_ar) ||
                    (isEn ? "Botanical" : "نباتي")
                  }
                  description={
                    isEn
                      ? product.short_description_en || product.description_en
                      : product.short_description_ar || product.description_ar
                  }
                  image={product.image}
                />
              ))}
            </div>
          )}

        </div>
      </section>

    </Layout>
  );
};

export default Products;
