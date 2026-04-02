import { loadAllContent } from '../utils/loadAllContent';

class CategoryPage {
  visitCategory(url, headers) {
    cy.visit(url, { headers });
    loadAllContent();
  }

  collectProductUrls() {
    return cy.get('a.ProductCard-Link, a.ProductCard-Link.ProductCard-Link_isDesktopFilters', { timeout: 120000 })
      .then(($cards) => {
        const urlSet = new Set();

        $cards.each((_, card) => {
          // Get the parent div of the anchor tag
          const parentDiv = Cypress.$(card).closest('div');
          cy.log('Parent div HTML: ' + parentDiv.html());
          const href = Cypress.$(card).attr('href');
          if (href) {
            urlSet.add(
              href.startsWith('http')
                ? href
                : `https://www.panhomestores.com${href}`
            );
          }
        });

        const productUrls = Array.from(urlSet);
        cy.log('Collected product URLs: ' + JSON.stringify(productUrls));
        cy.log(`Unique products found: ${productUrls.length}`);

        return cy.wrap(productUrls);
      });
  }
 

}

export default CategoryPage;
