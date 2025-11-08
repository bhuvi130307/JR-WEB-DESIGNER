$(document).ready(function () {
  let cartCount = 0;

  // Create a small badge near the navbar brand
  $(".navbar-brand").append(
    '<span id="cart-badge" class="badge bg-primary ms-2">0</span>'
  );

  // When Add to Cart is clicked
  $(".add-cart").click(function () {
    cartCount++;
    $("#cart-badge").text(cartCount);

    // Small animation & alert
    $(this)
      .text("Added!")
      .addClass("btn-success")
      .removeClass("btn-outline-primary");

    setTimeout(() => {
      $(this)
        .text("Add to Cart")
        .removeClass("btn-success")
        .addClass("btn-outline-primary");
    }, 1500);

    // Optional jQuery toast-style alert
    $("body").append(`
      <div class="alert alert-success alert-dismissible fade show position-fixed bottom-0 end-0 m-3" role="alert" style="z-index:1050;">
        <strong>✔</strong> Item added to cart! (${cartCount} total)
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      </div>
    `);
  });
});
