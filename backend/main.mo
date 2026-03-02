import List "mo:core/List";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";
import Migration "migration";

(with migration = Migration.run)
actor {
  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    tags : [Text];
    price : Nat;
    imageUrl : ?Text;
  };

  type CustomOrderInquiry = {
    id : Nat;
    name : Text;
    contactNumber : Text;
    occasion : Text;
    productInterest : Text;
    specialMessage : Text;
  };

  module Product {
    public func compareByPrice(a : Product, b : Product) : Order.Order {
      Nat.compare(a.price, b.price);
    };
  };

  var nextProductId = 1;
  var nextInquiryId = 1;

  let giftCombos = Map.empty<Nat, Product>();
  let bouquets = Map.empty<Nat, Product>();
  let tShirtTypes = Map.empty<Nat, Product>();
  let cardOccasions = Map.empty<Nat, Product>();
  let namePlates = Map.empty<Nat, Product>();
  let customOrderInquiries = Map.empty<Nat, CustomOrderInquiry>();

  include MixinStorage();

  public shared ({ caller }) func addProduct(category : Text, name : Text, description : Text, tags : [Text], price : Nat, imageUrl : ?Text) : async Nat {
    let product : Product = {
      id = nextProductId;
      name;
      description;
      tags;
      price;
      imageUrl;
    };

    let collection = switch (category) {
      case ("giftCombo") { giftCombos };
      case ("bouquet") { bouquets };
      case ("tShirt") { tShirtTypes };
      case ("card") { cardOccasions };
      case ("namePlate") { namePlates };
      case (_) { return 0 };
    };
    collection.add(nextProductId, product);

    nextProductId += 1;
    product.id;
  };

  public shared ({ caller }) func submitCustomOrderInquiry(name : Text, contactNumber : Text, occasion : Text, productInterest : Text, specialMessage : Text) : async Nat {
    let inquiry : CustomOrderInquiry = {
      id = nextInquiryId;
      name;
      contactNumber;
      occasion;
      productInterest;
      specialMessage;
    };
    customOrderInquiries.add(nextInquiryId, inquiry);
    nextInquiryId += 1;
    inquiry.id;
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    let collection = switch (category) {
      case ("giftCombo") { giftCombos };
      case ("bouquet") { bouquets };
      case ("tShirt") { tShirtTypes };
      case ("card") { cardOccasions };
      case ("namePlate") { namePlates };
      case (_) { return [] };
    };
    collection.values().toArray().sort(Product.compareByPrice);
  };

  public shared ({ caller }) func searchProducts(searchTerm : Text) : async {
    giftCombos : [Product];
    bouquets : [Product];
    tShirtTypes : [Product];
    cardOccasions : [Product];
    namePlates : [Product];
  } {
    let lowerSearchTerm = searchTerm.toLower();

    func containsTerm(text : Text) : Bool {
      text.toLower().contains(#text lowerSearchTerm);
    };

    func filterCategory(category : Map.Map<Nat, Product>) : [Product] {
      let filtered = List.empty<Product>();
      category.values().forEach(func(product) { if (containsTerm(product.name) or containsTerm(product.description)) { filtered.add(product) } });
      filtered.toArray();
    };

    {
      giftCombos = filterCategory(giftCombos);
      bouquets = filterCategory(bouquets);
      tShirtTypes = filterCategory(tShirtTypes);
      cardOccasions = filterCategory(cardOccasions);
      namePlates = filterCategory(namePlates);
    };
  };
};
