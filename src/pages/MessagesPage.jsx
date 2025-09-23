import { useEffect, useState } from "react";
import Page from "./Page.jsx";
import { useAuth } from "../AuthProvider.jsx";
import { Link } from "react-router";
import { format } from "date-fns";

export default function MessagesPage() {
  return (
    <Page>
      <main className="main">
        <MessagesContent />
      </main>
    </Page>
  );
}

function MessagesContent() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!user) {
      return;
    }
    const getMessages = async () => {
      try {
        const endpoint = import.meta.env.VITE_API_URL + "/messages";
        const res = await fetch(endpoint, {
          credentials: "include",
        });
        const data = await res.json();
        if (data.get) {
          setMessages(data.messages);
        }
      } catch (err) {
        console.error(err);
      }
    };
    getMessages();
  }, [user]);

  const messageElements = messages.map((message) => (
    <MessageContainer key={message.id} userId={user.id} message={message} />
  ));

  return (
    <>
      <Link to="/messages">Go back to messages</Link>
      <h2 className="messages-heading">Messages</h2>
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
      <p>Time: {format(new Date(message.createdAt), "LLL dd yyyy HH:mm:ss")}</p>
      <p>Content: {message.content}</p>
    </div>
  );
}
