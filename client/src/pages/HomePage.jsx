import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import Hero from "../sections/home/Hero";
import CategoryStrip from "../sections/home/CategoryStrip";
import TrendingProducts from "../sections/home/TrendingProducts";
import PromoBanner from "../sections/home/PromoBanner";
import HowItWorks from "../sections/home/HowItWorks";
import PopularSuppliers from "../sections/home/PopularSuppliers";
import TrustStrip from "../sections/home/TrustStrip";
import { fetchCategories } from "../features/categories/categoriesSlice";
import { fetchProducts } from "../features/products/productsSlice";
import { fetchSuppliers } from "../features/suppliers/suppliersSlice";

const MAX_AUTO_RETRIES = 2;

const HomePage = () => {
  const dispatch = useDispatch();
  const categoriesStatus = useSelector((state) => state.categories.status);
  const categories = useSelector((state) => state.categories.categories);
  const productsStatus = useSelector((state) => state.products.status);
  const products = useSelector((state) => state.products.products);
  const suppliersStatus = useSelector((state) => state.suppliers.status);
  const suppliers = useSelector((state) => state.suppliers.suppliers);
  const retriesRef = useRef({ categories: 0, products: 0, suppliers: 0 });

  useEffect(() => {
    if (categoriesStatus === "idle") dispatch(fetchCategories());
    if (productsStatus === "idle") dispatch(fetchProducts({ page: 1, limit: 8 }));
    if (suppliersStatus === "idle") dispatch(fetchSuppliers());
  }, [dispatch, categoriesStatus, productsStatus, suppliersStatus]);

  useEffect(() => {
    const retries = retriesRef.current;
    const sources = [
      {
        status: categoriesStatus,
        key: "categories",
        fetch: () => dispatch(fetchCategories()),
      },
      {
        status: productsStatus,
        key: "products",
        fetch: () => dispatch(fetchProducts({ page: 1, limit: 8 })),
      },
      {
        status: suppliersStatus,
        key: "suppliers",
        fetch: () => dispatch(fetchSuppliers()),
      },
    ];

    const timers = [];
    sources.forEach(({ status, key, fetch }) => {
      if (status === "succeeded") retries[key] = 0;
      if (status === "failed" && retries[key] < MAX_AUTO_RETRIES) {
        retries[key] += 1;
        timers.push(setTimeout(fetch, 3000));
      }
    });
    return () => timers.forEach((t) => clearTimeout(t));
  }, [
    dispatch,
    categoriesStatus,
    productsStatus,
    suppliersStatus,
  ]);

  return (
    <>
      <Hero categories={categories} products={products} />
      <CategoryStrip categories={categories} status={categoriesStatus} />
      <TrendingProducts products={products} status={productsStatus} />
      <PromoBanner />
      <HowItWorks />
      <PopularSuppliers suppliers={suppliers} status={suppliersStatus} />
      <TrustStrip />
    </>
  );
};

export default HomePage;