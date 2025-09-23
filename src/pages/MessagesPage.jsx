import { useEffect, useState } from "react";
import Page from "./Page.jsx";
import { useAuth } from "../AuthProvider.jsx";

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
      <h2 className="messages-heading">Messages</h2>
      {messageElements}
    </>
  );
}

function MessageContainer({ message, userId }) {
  return (
    <div className="">
      <p>
        Receiver: {message.receiverId === userId ? "You" : message.receiverId}
      </p>
      <p>Sender: {message.senderId === userId ? "You" : message.senderId}</p>
      <p>Time: {message.createdAt}</p>
      <p>Content: {message.content}</p>
    </div>
  );
}
