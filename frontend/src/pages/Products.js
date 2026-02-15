import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getProducts, getCategories, getBrands } from '../services/api';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get('category') || '';
  const selectedBrand = searchParams.get('brand') || '';
  const search = searchParams.get('search') || '';
  const ordering = searchParams.get('ordering') || '-created_at';
  const isFeatured = searchParams.get('is_featured') || '';

  useEffect(() => {
    fetchData();
  }, [selectedCategory, selectedBrand, search, ordering, isFeatured]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const params = {};
      if (selectedCategory) params.category__slug = selectedCategory;
      if (selectedBrand) params.brand__slug = selectedBrand;
      if (search) params.search = search;
      if (isFeatured) params.is_featured = isFeatured;
      params.ordering = ordering;

      const [productsRes, categoriesRes, brandsRes] = await Promise.all([
        getProducts(params),
        getCategories(),
        getBrands()
      ]);

      setProducts(productsRes.data.results || productsRes.data);
      setCategories(categoriesRes.data.results || categoriesRes.data);
      setBrands(brandsRes.data.results || brandsRes.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (filterType, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(filterType, value);
    } else {
      params.delete(filterType);
    }
    setSearchParams(params);
  };

  return (
    <div className="products-page">
      <div className="container">
        <div className="page-header">
          <h1>Prodotti di Lusso</h1>
        </div>

        <div className="products-layout">
          {/* Sidebar Filters */}
          <aside className="filters-sidebar">
            <div className="filter-group">
              <h3>Categorie</h3>
              <div className="filter-options">
                <button
                  className={!selectedCategory ? 'active' : ''}
                  onClick={() => handleFilterChange('category', '')}
                >
                  Tutte
                </button>
                {categories.map((category) => (
                  <button
                    key={category.id}
                    className={selectedCategory === category.slug ? 'active' : ''}
                    onClick={() => handleFilterChange('category', category.slug)}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Brand</h3>
              <div className="filter-options">
                <button
                  className={!selectedBrand ? 'active' : ''}
                  onClick={() => handleFilterChange('brand', '')}
                >
                  Tutti
                </button>
                {brands.map((brand) => (
                  <button
                    key={brand.id}
                    className={selectedBrand === brand.slug ? 'active' : ''}
                    onClick={() => handleFilterChange('brand', brand.slug)}
                  >
                    {brand.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Ordina per</h3>
              <select 
                value={ordering}
                onChange={(e) => handleFilterChange('ordering', e.target.value)}
              >
                <option value="-created_at">Più recenti</option>
                <option value="price">Prezzo: basso a alto</option>
                <option value="-price">Prezzo: alto a basso</option>
                <option value="name">Nome A-Z</option>
              </select>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="products-content">
            {loading ? (
              <div className="loading">Caricamento...</div>
            ) : products.length > 0 ? (
              <>
                <div className="products-count">
                  {products.length} prodotti trovati
                </div>
                <div className="products-grid">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </>
            ) : (
              <div className="no-products">
                Nessun prodotto trovato
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
