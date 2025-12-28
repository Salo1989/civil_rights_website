// === Basic Object with a Display Function ===
/**
 * Displays properties of an object.
 * @param {Object} obj - Object to display.
 */
// === Civil Rights Leader Display Function ===
/**
 * Displays a civil rights leader's name if the object has valid properties.
 * @param {Object} leader - Object containing firstName and lastName properties.
 */
function displayLeader(leader) {
  if (leader && leader.firstName && leader.lastName) {
    console.log(`${leader.firstName} ${leader.lastName}`);
  } else {
    console.log("Invalid leader object. Must have firstName and lastName properties.");
  }
}

// Example Object
const myLeader = {
  firstName: "Martin",
  lastName: "King"
};
displayLeader(myLeader); // Output: Martin King

// === Leader Entity with Custom Methods ===
/**
 * Represents a civil rights leader with customizable properties and methods.
 */
const leaderEntity = {
  firstName: "",
  lastName: "",

  /**
   * Sets the leader's name.
   * @param {string} first - First name of the leader.
   * @param {string} last - Last name of the leader.
   */
  setName(first, last) {
    this.firstName = first;
    this.lastName = last;
    console.log(`Leader name set to: ${this.firstName} ${this.lastName}`);
  },

  /**
   * Displays the leader's information.
   */
  displayInfo() {
    displayLeader(this);
  }
};

// Example Usage
leaderEntity.setName("Rosa", "Parks");
leaderEntity.displayInfo(); // Output: Rosa Parks

// === Entity with Attributes ===
const entity = {
  attribute1: 0,
  attribute2: 0,
  
  /**
   * Modifies attribute1.
   * @param {number} amount - Amount to adjust attribute1 by.
   */
  action1(amount) {
    this.attribute1 = Math.max(0, this.attribute1 + amount);
    console.log(`Action1 performed. Attribute1: ${this.attribute1}`);
  },

  /**
   * Modifies attribute2.
   * @param {number} amount - Amount to adjust attribute2 by.
   */
  action2(amount) {
    this.attribute2 = Math.max(0, this.attribute2 + amount);
    console.log(`Action2 performed. Attribute2: ${this.attribute2}`);
  }
};

// Example Usage
entity.action1(5);
entity.action2(3);

// === Object with Array Property and Functions ===
/**
 * Represents an item with a list of elements.
 */
const item = {
  name: "ItemName",
  count: 0,
  list: ["element1", "element2"]
};

/**
 * Updates the count of the item.
 * @param {Object} item - Item object to update.
 * @param {number} newCount - New count value.
 */
function updateCount(item, newCount) {
  item.count = newCount;
  console.log(`Count updated to: ${item.count}`);
}

/**
 * Adds an element to the item's list.
 * @param {Object} item - Item object to modify.
 * @param {string} element - Element to add.
 */
function addElement(item, element) {
  item.list.push(element);
  console.log(`Element added: ${element}`);
}

/**
 * Removes an element from the item's list.
 * @param {Object} item - Item object to modify.
 * @param {string} element - Element to remove.
 */
function removeElement(item, element) {
  item.list = item.list.filter(item => item !== element);
  console.log(`Element removed: ${element}`);
}

/**
 * Displays item details.
 * @param {Object} item - Item object to display.
 */
function displayItem(item) {
  console.log(`Name: ${item.name}`);
  console.log(`Count: ${item.count}`);
  console.log(`List: ${item.list.join(", ")}`);
}

// Example Usage
displayItem(item);
updateCount(item, 10);
addElement(item, "element3");
removeElement(item, "element1");
displayItem(item);

// === Array of Objects ===
/**
 * Array of objects with customizable properties.
 */
const collection = [
  { name: "Item1", status: true },
  { name: "Item2", status: false }
];

/**
 * Displays collection items and their status.
 */
collection.forEach(item => {
  console.log(`Name: ${item.name}`);
  console.log(`Status: ${item.status ? "Active" : "Inactive"}`);
});