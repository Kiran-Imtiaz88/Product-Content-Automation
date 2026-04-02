class ProductPage {
  constructor() {
    this.attributes = [
      'Material',
      'Sec Material',
      'Includes Scatter Cushions',
      'Color',
      'Dimensions',
      'Assembly Provided',
      'Warranty',
      'Filling',
      'Features',
      'Care Instructions',
      'Seating Height',
      'Seating Capacity','Arm Style','Weight'
    ];
  }

  scrapeProduct(url, sheetName, writtenSkus) {
    cy.visit(url);
     cy.get('.ProductAttributes-Content', { timeout: 80000 })
    .should('exist')
    .then(($content) => {
      const productData = {};

      // Extract Title 
      cy.document().then((doc) => {
        let titleValue = '';
        const titleEl = doc.querySelector('.ProductActions-Title');
        if (titleEl) {
          titleValue = titleEl.textContent.trim();
        }
        cy.log('Title extracted using .ProductActions-Title: ' + titleValue);
        productData['Title'] = titleValue ? titleValue : 'missing';


        // Extract SKU
        cy.get('.ProductActions-Section.ProductActions-Section_type_sku', { timeout: 80000 })
          .invoke('text')
          .then((text) => {
            const sku = text.replace('Code:', '').trim();
            cy.log('SKU:', sku);
            productData['Product SKU'] = sku ? sku : 'missing';



            // Extract each attribute from the attributes table or list
            this.attributes.forEach(attr => {
              const label = $content.find(`.ProductAttributes-AttributeLabel:contains('${attr}')`);
              if (label.length) {
                const value = label.next('.ProductAttributes-ValueLabel').text().trim();
                productData[attr] = value;
                cy.log(`${attr}: ${value}`);
              } else {
                cy.log(`${attr}: missing`);
                productData[attr] = 'missing';
              }
            });
            
            // Always extract price (fallback if missing)
            cy.get('.ProductActions-PriceWrapper > .ProductPrice > .ProductPrice-PriceWrapper > .ProductPrice-Price > .ProductPrice-PriceValue > .PriceWithSymbol')
              .invoke('text')
              .then((priceText) => {
                const cleaned = priceText.trim();
                productData['Price'] = cleaned ? cleaned : 'missing';
                cy.log('Product Price: ' + productData['Price']);
                // Finalize title if still missing
                if (!productData['Title'] || productData['Title'] === 'missing' || productData['Title'] === null) {
                  productData['Title'] = titleValue;
                }
                cy.log('Extracted Product Data: ' + JSON.stringify(productData));


                
                // Use SKU, Title, or URL as unique key for deduplication
                const uniqueKey = productData['Product SKU'] || productData['Title'] || currentUrl;
                cy.log('Checking uniqueKey for deduplication: ' + uniqueKey);
                if (!writtenSkus.has(uniqueKey)) {
                  writtenSkus.add(uniqueKey);
                  cy.log('Writing product to Excel: ' + uniqueKey);
                  cy.task('writeToExcel', {
                    data: productData,
                    sheetName: sheetName, // dynamic category name
                    filePath: 'f:/Kiran Learning/Pan_Home_Sofa/productData.xlsx'
                  });

                } else {
                  cy.log('Duplicate product, skipping Excel write: ' + uniqueKey);
                }
              });
          });
      });
    });

    
}

}

export default ProductPage;
