function createCounter(container) {
  const counterDiv = document.createElement("div");
  counterDiv.classList.add("flex", "items-center", "gap-3");

  let count = 0;

  const countDisplay = document.createElement("span");
  countDisplay.textContent = count;
  countDisplay.classList.add(
    "min-w-10",
    "text-base",
    "font-bold",
    "text-center"
  );

  const incrementButton = document.createElement("button");
  incrementButton.textContent = "Increment";
  incrementButton.classList.add(
    "py-2",
    "px-4",
    "bg-sky-600",
    "text-white",
    "hover:bg-sky-700",
    "cursor-pointer",
    "my-0",
    "rounded-lg"
  );
  incrementButton.addEventListener("click", () => {
    count++;
    countDisplay.textContent = count;
  });

  const decrementButton = document.createElement("button");
  decrementButton.textContent = "Decrement";
  decrementButton.classList.add(
    "py-2",
    "px-4",
    "bg-gray-500",
    "text-white",
    "hover:bg-gray-600",
    "cursor-pointer",
    "my-0",
    "rounded-lg"
  );
  decrementButton.addEventListener("click", () => {
    count--;
    countDisplay.textContent = count;
  });

  counterDiv.appendChild(decrementButton);
  counterDiv.appendChild(countDisplay);
  counterDiv.appendChild(incrementButton);

  container.appendChild(counterDiv);
}

// Create Multiple counters
const countersContainer = document.getElementById("counters");
countersContainer.classList.add("space-y-4");

for (let i = 0; i < 3; i++) {
  createCounter(countersContainer);
}
