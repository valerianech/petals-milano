 const form = document.querySelector("form");
        const thanks = document.querySelector("#thanks");

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            thanks.style.display = "block";
            form.reset();
        });

        // Subscription: click on a plan to select it
        const plans = document.querySelectorAll(".plan");
        const typeSelect = document.querySelector("#type");

        plans.forEach(function (plan) {
            plan.addEventListener("click", function () {
                plans.forEach(function (other) {
                    other.classList.remove("selected");
                });
                plan.classList.add("selected");
                typeSelect.value = plan.dataset.plan;
            });
        });