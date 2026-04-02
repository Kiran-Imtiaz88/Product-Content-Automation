export function loadAllContent() {
  let lastCount = 0;
  function scrollUntilDone() {
    cy.get('.ProductCard-Link').then(($links) => {
      if ($links.length > lastCount) {
        lastCount = $links.length;
        cy.wrap($links.last()).scrollIntoView();
        cy.wait(2000);
        scrollUntilDone();
      }
    });
  }
  scrollUntilDone();
}
