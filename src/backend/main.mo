import VarArray "mo:core/VarArray";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Bool "mo:core/Bool";

actor {
  type Message = {
    id : Nat;
    name : Text;
    message : Text;
  };

  type Rating = {
    id : Nat;
    stars : Nat;
    name : Text;
    comment : Text;
  };

  var nextMessageId = 0;
  var nextRatingId = 0;

  var messages : [var Message] = [var];
  var ratings : [var Rating] = [var];

  public shared ({ caller }) func submitMessage(name : Text, message : Text) : async Bool {
    if (Text.equal(name, "") or Text.equal(message, "")) {
      Runtime.trap("Name and message cannot be empty.");
    };

    let newMessage : Message = {
      id = nextMessageId;
      name;
      message;
    };

    let newMessages = VarArray.tabulate<Message>(
      messages.size() + 1,
      func(i) {
        if (i < messages.size()) { messages[i] } else { newMessage };
      },
    );

    messages := newMessages;
    nextMessageId += 1;
    true;
  };

  public shared ({ caller }) func submitRating(stars : Nat, name : Text, comment : Text) : async Bool {
    if (stars < 1 or stars > 5) {
      Runtime.trap("Stars must be between 1 and 5.");
    };

    let ratingName = if (Text.equal(name, "")) { "Anonymous" } else { name };
    let ratingComment = if (Text.equal(comment, "")) { "No comment" } else { comment };

    let newRating : Rating = {
      id = nextRatingId;
      stars;
      name = ratingName;
      comment = ratingComment;
    };

    let newRatings = VarArray.tabulate<Rating>(
      ratings.size() + 1,
      func(i) {
        if (i < ratings.size()) { ratings[i] } else { newRating };
      },
    );

    ratings := newRatings;
    nextRatingId += 1;
    true;
  };

  public query ({ caller }) func getAllMessages() : async [Message] {
    messages.toArray();
  };

  public query ({ caller }) func getAllRatings() : async [Rating] {
    ratings.toArray();
  };

  public query ({ caller }) func getAverageRating() : async Float {
    if (ratings.size() == 0) { Runtime.trap("No ratings available. ") } else {
      let sum = ratings.values().toArray().foldLeft(0, func(acc, r) { acc + r.stars });
      sum.toFloat() / ratings.size().toInt().toFloat();
    };
  };

  public shared ({ caller }) func deleteMessage(id : Nat) : async () {
    if (id >= messages.size()) {
      Runtime.trap("Message not found. ");
    } else {
      let newMessagesArray = messages.toArray().filter(func(msg) { msg.id != id });
      messages := newMessagesArray.toVarArray();
    };
  };

  public shared ({ caller }) func deleteRating(id : Nat) : async () {
    if (id >= ratings.size()) {
      Runtime.trap("Rating not found. ");
    } else {
      let newRatingsArray = ratings.toArray().filter(func(rating) { rating.id != id });
      ratings := newRatingsArray.toVarArray();
    };
  };
};
