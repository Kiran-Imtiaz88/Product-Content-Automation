import CategoryPage from '../../pages/CategoryPage';
import ProductPage from '../../pages/ProductPage';

Cypress.on('uncaught:exception', () => false);

describe('Pan Home Sofa Categories - POM', () => {

  const categoryPage = new CategoryPage();
  const productPage = new ProductPage();
  const writtenSkus = new Set();

  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0 Safari/537.36'
  };

  const categoryUrls = [
    //for better results, you can add/remove category URLs as needed
    'https://www.panhomestores.com/uae_en/furniture/sofas/sofa-beds',
    'https://www.panhomestores.com/uae_en/furniture/sofas/4-seaters',
    'https://www.panhomestores.com/uae_en/furniture/sofas/3-seaters',
    'https://www.panhomestores.com/uae_en/furniture/sofas/2-seaters',
    'https://www.panhomestores.com/uae_en/furniture/sofas/sofa-sets',
    'https://www.panhomestores.com/uae_en/furniture/sofas/single-seaters',
    'https://www.panhomestores.com/uae_en/furniture/sofas/corner-sofa-sets',
    'https://www.panhomestores.com/uae_en/modular-furniture/modular-sofa',
    'https://www.panhomestores.com/uae_en/furniture/sofas/recliners',
    'https://www.panhomestores.com/uae_en/furniture/sofas/ottomans-stools',
    'https://www.panhomestores.com/uae_en/furniture/sofas/living-chair/accent-chair',
    'https://www.panhomestores.com/uae_en/furniture/sofas/living-chair/tea-set',
    'https://www.panhomestores.com/uae_en/furniture/sofas/living-chair/rocking-chair',
    'https://www.panhomestores.com/uae_en/furniture/sofas/living-chair/lounge-chair',
    'https://www.panhomestores.com/uae_en/furniture/sofas/living-chair',
    'https://www.panhomestores.com/uae_en/furniture/sofas/recliners/corner-recliner',
    'https://www.panhomestores.com/uae_en/furniture/sofas/recliners/modular-recliner',
    'https://www.panhomestores.com/uae_en/furniture/sofas/recliners/single-seater',
    'https://www.panhomestores.com/uae_en/furniture/sofas/recliners/2-seater',
    'https://www.panhomestores.com/uae_en/furniture/sofas/recliners/3-seater'

    
  ];

  categoryUrls.forEach((url) => {
    const sheetName = url.split('/').filter(Boolean).pop();
    it(`Verify product list and detail of category: ${sheetName}`, () => {
      
      categoryPage.visitCategory(url, headers);

      categoryPage.collectProductUrls().then((productUrls) => {
        productUrls.forEach((productUrl) => {
          productPage.scrapeProduct(productUrl, sheetName, writtenSkus);
        });
      });
    });
  });

});
