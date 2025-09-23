import { useEffect, useState } from "react";
import Page from "./Page.jsx";
import { useAuth } from "../AuthProvider.jsx";
import { Link, useParams } from "react-router";

export default function ConversationPage() {
  return (
    <Page>
      <main className="main">
        <ConversationContent />
      </main>
    </Page>
  );
}

function ConversationContent() {
  const { user } = useAuth();
  const { userId: otherUserId } = useParams();
  const [messages, setConversation] = useState([]);

  useEffect(() => {
    if (!user) {
      return;
    }
    const getConversation = async () => {
      try {
        const endpoint =
          import.meta.env.VITE_API_URL + "/messages/" + otherUserId;
        const res = await fetch(endpoint, {
          credentials: "include",
        });
        const data = await res.json();
        if (data.get) {
          setConversation(data.messages);
        }
      } catch (err) {
        console.error(err);
      }
    };
    getConversation();
  }, [user]);

  const messageElements = messages.map((message) => (
    <MessageContainer key={message.id} userId={user.id} message={message} />
  ));

  return (
    <>
      <Link to="/messages">Go back to messages</Link>
      <h2 className="messages-heading">Conversation</h2>
      {messageElements}
    </>
  );
}

function MessageContainer({ message, userId }) {
  const sender = message.sender.id === userId;
  const otherId = sender ? message.receiver.id : message.sender.id;
  return (
    <div className="">
      <p>
        Receiver:{" "}
        {!sender ? (
          "You"
        ) : (
          <Link to={"/messages/" + otherId}>{message.receiver.username}</Link>
        )}
      </p>
      <p>
        Sender:{" "}
        {sender ? (
          "You"
        ) : (
          <Link to={"/messages/" + otherId}>{message.sender.username}</Link>
        )}
      </p>
      <p>Time: {message.createdAt}</p>
      <p>Content: {message.content}</p>
    </div>
  );
}
