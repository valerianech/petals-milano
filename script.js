// 1. ФОРМА: отменяем перезагрузку страницы, показываем Grazie!, очищаем поля
 const form = document.querySelector("form");
        const thanks = document.querySelector("#thanks");

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            thanks.style.display = "block";
            form.reset();
        });

        // 2. ПОДПИСКА: клик по карточке — рамка + этот тариф выбирается в форме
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

        // 3. OUR WAY: анимация, когда раздел появляется на экране (IntersectionObserver)
        // Our way: photo slides in from the left, text from the right,
        // when the section scrolls into view
        const ourWay = document.querySelector("#our-way");
        ourWay.classList.add("animate");

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    ourWay.classList.add("visible");
                    observer.unobserve(ourWay);
                }
            });
        }, { threshold: 0.25 });

        observer.observe(ourWay);


        // 4. HOW IT WORKS: шаги 1, 2, 3 появляются по очереди при прокрутке
        // How it works: the three steps appear one by one when scrolled into view
        const steps = document.querySelector(".steps");
        steps.classList.add("animate");

        const stepsObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    steps.classList.add("visible");
                    stepsObserver.unobserve(steps);
                }
            });
        }, { threshold: 0.3 });

        stepsObserver.observe(steps);
