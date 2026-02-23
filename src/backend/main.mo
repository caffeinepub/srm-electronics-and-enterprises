import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import List "mo:core/List";
import Int "mo:core/Int";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinStorage "blob-storage/Mixin";
import AccessControl "authorization/access-control";
import Storage "blob-storage/Storage";
import Stripe "stripe/stripe";
import OutCall "http-outcalls/outcall";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Include authorization and storage
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  // Enums and constants
  module Category {
    public type Category = {
      #ledTVs;
      #refrigerators;
      #washingMachines;
      #mobilePhones;
      #laptopsTablets;
      #kitchenAppliances;
      #audioHomeTheater;
      #fansCoolers;
      #invertersBatteries;
      #accessoriesCables;
    };

    public func compare(cat1 : Category, cat2 : Category) : Order.Order {
      switch (cat1, cat2) {
        case (#ledTVs, #ledTVs) { #equal };
        case (#refrigerators, #refrigerators) { #equal };
        case (#washingMachines, #washingMachines) { #equal };
        case (#mobilePhones, #mobilePhones) { #equal };
        case (#laptopsTablets, #laptopsTablets) { #equal };
        case (#kitchenAppliances, #kitchenAppliances) { #equal };
        case (#audioHomeTheater, #audioHomeTheater) { #equal };
        case (#fansCoolers, #fansCoolers) { #equal };
        case (#invertersBatteries, #invertersBatteries) { #equal };
        case (#accessoriesCables, #accessoriesCables) { #equal };
        case (#ledTVs, _) { #less };
        case (#refrigerators, #ledTVs) { #greater };
        case (#refrigerators, _) { #less };
        case (#washingMachines, #accessoriesCables) { #less };
        case (#washingMachines, #audioHomeTheater) { #less };
        case (#washingMachines, #fansCoolers) { #less };
        case (#washingMachines, #invertersBatteries) { #less };
        case (#washingMachines, #kitchenAppliances) { #less };
        case (#washingMachines, #laptopsTablets) { #less };
        case (#washingMachines, #ledTVs) { #greater };
        case (#washingMachines, #mobilePhones) { #less };
        case (#washingMachines, #refrigerators) { #greater };
        case (_) { #greater };
      };
    };
  };

  module OrderStatus {
    public type OrderStatus = {
      #pending;
      #confirmed;
      #processing;
      #shipped;
      #delivered;
    };

    public func compare(status1 : OrderStatus, status2 : OrderStatus) : Order.Order {
      switch (status1, status2) {
        case (#pending, #pending) { #equal };
        case (#confirmed, #confirmed) { #equal };
        case (#processing, #processing) { #equal };
        case (#shipped, #shipped) { #equal };
        case (#delivered, #delivered) { #equal };
        case (#pending, _) { #less };
        case (#confirmed, #pending) { #greater };
        case (#confirmed, _) { #less };
        case (#processing, #delivered) { #less };
        case (#processing, #pending) { #greater };
        case (#processing, #shipped) { #less };
        case (#processing, #confirmed) { #greater };
        case (#shipped, #delivered) { #less };
        case (#shipped, _) { #greater };
        case (#delivered, _) { #greater };
      };
    };
  };

  module CartItem {
    public type CartItem = {
      productId : Text;
      name : Text;
      price : Int;
      quantity : Nat;
    };
  };

  public type Category = Category.Category;
  public type OrderStatus = OrderStatus.OrderStatus;

  public type Product = {
    id : Text;
    name : Text;
    description : Text;
    specifications : Text;
    price : Int;
    inventoryQuantity : Int;
    emiAvailable : Bool;
    image : Storage.ExternalBlob;
    category : Category;
  };

  public type OrderItem = {
    productId : Text;
    name : Text;
    quantity : Nat;
    price : Int;
  };

  public type Order = {
    id : Text;
    user : Principal;
    items : [OrderItem];
    totalAmount : Int;
    status : OrderStatus;
    timestamp : Time.Time;
    customerName : Text;
    customerPhone : Text;
    customerAddress : Text;
    paymentStatus : Bool;
  };

  public type UserProfile = {
    name : Text;
    phone : Text;
    address : Text;
  };

  let products = Map.empty<Text, Product>();
  let orders = Map.empty<Text, Order>();
  let carts = Map.empty<Principal, List.List<{ productId : Text; name : Text; price : Int; quantity : Nat }>>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  public shared ({ caller }) func addProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin can add products");
    };
    products.add(product.id, product);
  };

  public shared ({ caller }) func updateProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin can update products");
    };
    products.add(product.id, product);
  };

  public shared ({ caller }) func deleteProduct(productId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin can delete products");
    };
    products.remove(productId);
  };

  public query ({ caller }) func getProduct(productId : Text) : async Product {
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    let iter = products.values();
    iter.toArray();
  };

  public query ({ caller }) func getProductsByCategory(category : Category) : async [Product] {
    let iter = products.values().filter(
      func(product) { Category.compare(product.category, category) == #equal }
    );
    iter.toArray();
  };

  public query ({ caller }) func searchProducts(searchTerm : Text) : async [Product] {
    let iter = products.values().filter(
      func(product) { product.name.contains(#text searchTerm) }
    );
    iter.toArray();
  };

  public shared ({ caller }) func addToCart(productId : Text, quantity : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add items to cart");
    };
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) {
        if (quantity > product.inventoryQuantity.toNat()) {
          Runtime.trap("Not enough inventory");
        };
        switch (carts.get(caller)) {
          case (null) {
            let newList = List.empty<{ productId : Text; name : Text; price : Int; quantity : Nat }>();
            newList.add({ productId; name = product.name; price = product.price; quantity });
            carts.add(caller, newList);
          };
          case (?cartItems) {
            cartItems.add({ productId; name = product.name; price = product.price; quantity });
            carts.add(caller, cartItems);
          };
        };
      };
    };
  };

  public shared ({ caller }) func removeFromCart(productId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can remove items from cart");
    };
    switch (carts.get(caller)) {
      case (null) { () };
      case (?cartItems) {
        let filteredItems = cartItems.filter(
          func(item) { item.productId != productId }
        );
        carts.add(caller, filteredItems);
      };
    };
  };

  public query ({ caller }) func getCart() : async [CartItem.CartItem] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view cart");
    };
    switch (carts.get(caller)) {
      case (null) { [] };
      case (?cartItems) {
        let cartValues = cartItems.toArray();
        cartValues.map<{ productId : Text; name : Text; price : Int; quantity : Nat }, CartItem.CartItem>(
          func(item) {
            {
              productId = item.productId;
              name = item.name;
              price = item.price;
              quantity = item.quantity;
            };
          }
        );
      };
    };
  };

  public query ({ caller }) func calculateCartTotal() : async Int {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can calculate cart total");
    };
    switch (carts.get(caller)) {
      case (null) { 0 };
      case (?cartItems) {
        var total = 0;
        for (item in cartItems.values()) {
          total += item.price.toNat() * item.quantity;
        };
        total;
      };
    };
  };

  public shared ({ caller }) func updateCartItem(productId : Text, quantity : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update cart items");
    };
    switch (carts.get(caller)) {
      case (null) { () };
      case (?cartItems) {
        let mapped = cartItems.map<{ productId : Text; name : Text; price : Int; quantity : Nat }, { productId : Text; name : Text; price : Int; quantity : Nat }>(func(item) {
          if (item.productId == productId) {
            { productId = item.productId; name = item.name; price = item.price; quantity };
          } else { item };
        });
        carts.add(caller, mapped);
      };
    };
  };

  public shared ({ caller }) func clearCart() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can clear cart");
    };
    carts.remove(caller);
  };

  public shared ({ caller }) func createOrder(
    customerName : Text,
    customerPhone : Text,
    customerAddress : Text
  ) : async Order {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create orders");
    };
    switch (carts.get(caller)) {
      case (null) { Runtime.trap("Cart is empty") };
      case (?cartItems) {
        let itemsArray = cartItems.toArray();
        if (itemsArray.size() == 0) { Runtime.trap("Cart is empty") };

        var total = 0;
        let orderItems = itemsArray.map(
          func(item) {
            total += item.price.toNat() * item.quantity;
            {
              productId = item.productId;
              name = item.name;
              price = item.price;
              quantity = item.quantity;
            };
          }
        );

        let orderId = "order" # orders.size().toText();
        let order : Order = {
          id = orderId;
          user = caller;
          items = orderItems;
          totalAmount = total;
          status = #pending;
          timestamp = Time.now();
          customerName;
          customerPhone;
          customerAddress;
          paymentStatus = false;
        };

        orders.add(orderId, order);
        carts.remove(caller);
        order;
      };
    };
  };

  public query ({ caller }) func getOrder(orderId : Text) : async Order {
    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order not found") };
      case (?order) {
        if (order.user != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own orders");
        };
        order;
      };
    };
  };

  public query ({ caller }) func getUserOrders() : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their orders");
    };
    let iter = orders.values().filter(
      func(order) { order.user == caller }
    );
    iter.toArray();
  };

  public query ({ caller }) func getAllOrders() : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all orders");
    };
    let iter = orders.values();
    iter.toArray();
  };

  public query ({ caller }) func getOrdersByStatus(status : OrderStatus) : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can filter orders by status");
    };
    let iter = orders.values().filter(
      func(order) { OrderStatus.compare(order.status, status) == #equal }
    );
    iter.toArray();
  };

  public shared ({ caller }) func updateOrderStatus(orderId : Text, status : OrderStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin can update order status");
    };
    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order not found") };
      case (?order) {
        let updatedOrder = {
          id = order.id;
          user = order.user;
          items = order.items;
          totalAmount = order.totalAmount;
          status = status;
          timestamp = order.timestamp;
          customerName = order.customerName;
          customerPhone = order.customerPhone;
          customerAddress = order.customerAddress;
          paymentStatus = order.paymentStatus;
        };
        orders.add(orderId, updatedOrder);
      };
    };
  };

  // Stripe integration
  var stripeConfig : ?Stripe.StripeConfiguration = null;

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin can set Stripe configuration");
    };
    stripeConfig := ?config;
  };

  public query ({ caller }) func isStripeConfigured() : async Bool {
    stripeConfig != null;
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    switch (stripeConfig) {
      case (null) { Runtime.trap("Stripe is not configured") };
      case (?config) {
        await Stripe.getSessionStatus(config, sessionId, transform);
      };
    };
  };

  public shared ({ caller }) func createCheckoutSession(
    items : [Stripe.ShoppingItem],
    successUrl : Text,
    cancelUrl : Text
  ) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create checkout sessions");
    };
    switch (stripeConfig) {
      case (null) { Runtime.trap("Stripe is not configured") };
      case (?config) {
        await Stripe.createCheckoutSession(config, caller, items, successUrl, cancelUrl, transform);
      };
    };
  };

  public query ({ caller }) func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };
};
