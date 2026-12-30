const coupons = {
    "SAVE20": "20% Discount Applied!",
    "GIFT100": "₹100 Discount Applied!",
    "WELCOME10": "10% Discount Applied!"
};

function copyCoupon(code) {

    navigator.clipboard.writeText(code)
        .then(() => {
            alert("Coupon copied: " + code);
        })
        .catch(() => {
            alert("Coupon code: " + code);
        });

}

function redeemCoupon() {

    let code = document.getElementById("couponInput")
        .value.trim().toUpperCase();

    let result = document.getElementById("result");

    if (coupons[code]) {

        result.style.color = "green";
        result.innerText = coupons[code];

    } else {

        result.style.color = "red";
        result.innerText = "Invalid coupon code!";

    }

}

function claimCard(name) {

    alert("You selected " + name + "!");

}

function showLogin() {

    alert("Login feature coming soon!");

}