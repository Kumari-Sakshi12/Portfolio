        function showPage(pageId) {
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => {
                page.classList.remove('active');
            });
            
            const activePage = document.getElementById(pageId);
            if(activePage) {
                activePage.classList.add('active');
            }

            const navLinks = document.querySelectorAll('nav a');
            navLinks.forEach(link => {
                link.classList.remove('active-nav');
                if(link.getAttribute('href') === `#${pageId}`) {
                    link.classList.add('active-nav');
                }
            });
        }

        document.addEventListener("DOMContentLoaded", () => {
            showPage("about");
            attachBuyBtnEvents(); // मोडल इवेंट्स को बाइंड करने के लिए
        });

        let totalTasks = 0;
        let completedTasks = 0;
        let incompleteTasks = 0;

        function updateCounters() {
            document.getElementById("totalCounter").textContent = totalTasks;
            document.getElementById("completedCounter").textContent = completedTasks;
            document.getElementById("incompleteCounter").textContent = incompleteTasks;
        }

        function addTask() {
            const input = document.getElementById("taskInput");
            const taskText = input.value.trim();

            if (taskText === "") {
                alert("Please enter a task!");
                return;
            }

            const li = document.createElement("li");
            li.textContent = taskText;

            li.addEventListener("click", function () {
                if (li.classList.contains("completed")) {
                    li.classList.remove("completed");
                    completedTasks--;
                    incompleteTasks++;
                } else {
                    li.classList.add("completed");
                    completedTasks++;
                    incompleteTasks--;
                }
                updateCounters();
            });

            const delBtn = document.createElement("button");
            delBtn.textContent = "Delete";
            delBtn.classList.add("delete-btn");

            delBtn.addEventListener("click", function (e) {
                e.stopPropagation(); 

                if (li.classList.contains("completed")) {
                    completedTasks--;
                } else {
                    incompleteTasks--;
                }

                totalTasks--;
                li.remove();
                updateCounters();
            });

            li.appendChild(delBtn);
            document.getElementById("taskList").appendChild(li);
            totalTasks++;
            incompleteTasks++;
            updateCounters();

            input.value = "";
        }

        let selectedProduct = "";

        function attachBuyBtnEvents() {
            const buyButtons = document.querySelectorAll(".buy-btn");
            buyButtons.forEach(button => {
                button.onclick = function() {
                    const productCard = this.parentElement;
                    selectedProduct = productCard.querySelector("h3").textContent;
                    const productPrice = productCard.querySelector(".price").textContent;
                    
                    document.getElementById("modalTitle").textContent = selectedProduct;
                    document.getElementById("modalPrice").textContent = "Price: " + productPrice;
                    
                    document.getElementById("buyModal").style.display = "flex";
                };
            });
        }

        function closeModal() {
            document.getElementById("buyModal").style.display = "none";
        }

        function confirmPurchase() {
            closeModal();
            alert(`🎉 Success! Your order for "${selectedProduct}" has been placed successfully.`);
        }

        window.onclick = function(event) {
            const modal = document.getElementById("buyModal");
            if (event.target === modal) {
                modal.style.display = "none";
            }
        }

        document.addEventListener("DOMContentLoaded", () => {
            const form = document.querySelector("form");
            if(form) {
                form.addEventListener("submit", function (e) {
                    e.preventDefault();
                    alert("Message sent successfully!");
                    form.reset();
                });
            }
        });
        function filterAndSortProducts(){
            const category = document.getElementById("categoryFilter").value;
            const price = document.getElementById("priceFilter").value;
            const sort = document.getElementById("sortFilter").value;

            const container = document.querySelector(".product-container");
            let cards = [...document.querySelectorAll(".product-card")];

            cards.forEach(card => {
                const c = card.dataset.category;
                const p = parseInt(card.dataset.price);
                let show = true;

                if(category !== "all" && c !== category){
                    show = false;
                }

                if(price !== "all" && p > parseInt(price)){
                    show = false;
                }

                card.style.display = show ? "block" : "none";
            });

            cards.sort((a, b) => {
                const ra = parseFloat(a.dataset.rating);
                const rb = parseFloat(b.dataset.rating);

                if(sort === "high") return rb - ra;
                if(sort === "low") return ra - rb;
                return 0;
            });

            cards.forEach(card => container.appendChild(card));
            attachBuyBtnEvents();
        }