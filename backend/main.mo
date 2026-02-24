import List "mo:core/List";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import MixinStorage "blob-storage/Mixin";

actor {
  include MixinStorage();

  type ContactFormEntry = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let contactFormEntries = List.empty<ContactFormEntry>();

  public query func getContactFormEntryByIndex(index : Nat) : async ContactFormEntry {
    let entriesArray = contactFormEntries.toArray();
    if (index >= entriesArray.size()) {
      Runtime.trap("Index " # index.toText() # " does not exist.");
    };
    entriesArray[index];
  };

  public query func getContactFormEntries() : async [ContactFormEntry] {
    contactFormEntries.toArray();
  };

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, message : Text) : async () {
    let newContactFormEntry = {
      name;
      email;
      message;
      timestamp = Time.now();
    };
    contactFormEntries.add(newContactFormEntry);
  };
};
