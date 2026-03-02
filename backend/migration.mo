import Map "mo:core/Map";
import Nat "mo:core/Nat";

module {
  type OldGiftCombo = {
    id : Nat;
    name : Text;
    description : Text;
    tags : [Text];
    price : Nat;
  };

  type OldBouquet = {
    id : Nat;
    name : Text;
    description : Text;
    tags : [Text];
    price : Nat;
  };

  type OldTShirtType = {
    id : Nat;
    style : Text;
    description : Text;
    tags : [Text];
    price : Nat;
  };

  type OldCardOccasion = {
    id : Nat;
    occasion : Text;
    description : Text;
    tags : [Text];
    price : Nat;
  };

  type OldNamePlate = {
    id : Nat;
    name : Text;
    description : Text;
    tags : [Text];
    price : Nat;
  };

  type OldActor = {
    giftCombos : Map.Map<Nat, OldGiftCombo>;
    bouquets : Map.Map<Nat, OldBouquet>;
    tShirtTypes : Map.Map<Nat, OldTShirtType>;
    cardOccasions : Map.Map<Nat, OldCardOccasion>;
    namePlates : Map.Map<Nat, OldNamePlate>;
    nextBouquetId : Nat;
    nextCardId : Nat;
    nextComboId : Nat;
    nextPlateId : Nat;
    nextTShirtId : Nat;
  };

  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    tags : [Text];
    price : Nat;
    imageUrl : ?Text;
  };

  type NewActor = {
    giftCombos : Map.Map<Nat, Product>;
    bouquets : Map.Map<Nat, Product>;
    tShirtTypes : Map.Map<Nat, Product>;
    cardOccasions : Map.Map<Nat, Product>;
    namePlates : Map.Map<Nat, Product>;
  };

  public func run(old : OldActor) : NewActor {
    let giftCombos = old.giftCombos.map<Nat, OldGiftCombo, Product>(
      func(_id, oldCombo) {
        {
          id = oldCombo.id;
          name = oldCombo.name;
          description = oldCombo.description;
          tags = oldCombo.tags;
          price = oldCombo.price;
          imageUrl = null;
        };
      }
    );

    let bouquets = old.bouquets.map<Nat, OldBouquet, Product>(
      func(_id, oldBouquet) {
        {
          id = oldBouquet.id;
          name = oldBouquet.name;
          description = oldBouquet.description;
          tags = oldBouquet.tags;
          price = oldBouquet.price;
          imageUrl = null;
        };
      }
    );

    let tShirtTypes = old.tShirtTypes.map<Nat, OldTShirtType, Product>(
      func(_id, oldTShirt) {
        {
          id = oldTShirt.id;
          name = oldTShirt.style;
          description = oldTShirt.description;
          tags = oldTShirt.tags;
          price = oldTShirt.price;
          imageUrl = null;
        };
      }
    );

    let cardOccasions = old.cardOccasions.map<Nat, OldCardOccasion, Product>(
      func(_id, oldCard) {
        {
          id = oldCard.id;
          name = oldCard.occasion;
          description = oldCard.description;
          tags = oldCard.tags;
          price = oldCard.price;
          imageUrl = null;
        };
      }
    );

    let namePlates = old.namePlates.map<Nat, OldNamePlate, Product>(
      func(_id, oldPlate) {
        {
          id = oldPlate.id;
          name = oldPlate.name;
          description = oldPlate.description;
          tags = oldPlate.tags;
          price = oldPlate.price;
          imageUrl = null;
        };
      }
    );

    {
      giftCombos;
      bouquets;
      tShirtTypes;
      cardOccasions;
      namePlates;
    };
  };
};
