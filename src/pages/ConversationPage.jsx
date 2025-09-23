import { useEffect, useRef, useState } from "react";
import Page from "./Page.jsx";
import { useAuth } from "../AuthProvider.jsx";
import { Link, useNavigate, useParams } from "react-router";
import { format } from "date-fns";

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
  const navigate = useNavigate();
  const { user } = useAuth();
  const otherUser = useRef("Other User");
  const { userId: otherUserId } = useParams();
  const [conversation, setConversation] = useState([]);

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
          if (data.messages.length > 0) {
            const { sender, receiver } = data.messages[0];
            otherUser.current =
              user.username === sender.username ? receiver : sender;
            console.log("otherUser", otherUser);
          }
        }
      } catch (err) {
        console.error(err);
      }
    };
    getConversation();
  }, [user]);

  const messageElements = conversation.map((message, index) => (
    <MessageContainer
      key={message.id || index}
      userId={user.id}
      message={message}
    />
  ));

  if (!user) {
    return;
  }

  return (
    <>
      <Link to="/messages">Go back to messages</Link>
      <h2 className="messages-heading">Conversation</h2>
      {messageElements}
      <MessageForm
        setConversation={setConversation}
        currentUser={user}
        otherUser={otherUser.current}
      />
    </>
  );
}

function MessageContainer({ message, userId }) {
  const isSender = message.sender.id === userId;
  return (
    <div className="">
      <p>Receiver: {!isSender ? "You" : message.receiver.username}</p>
      <p>Sender: {isSender ? "You" : message.sender.username}</p>
      <p>Time: {format(new Date(message.createdAt), "LLL dd yyyy HH:mm:ss")}</p>
      <p>Content: {message.content}</p>
    </div>
  );
}

function MessageForm({ setConversation, currentUser, otherUser }) {
  function handleSubmitMessage(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const content = formData.get("message");
    console.log(content);
    const submit = async () => {
      try {
        const endpoint =
          import.meta.env.VITE_API_URL + "/messages/" + otherUser.id;
        const res = await fetch(endpoint, {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ content }),
        });
        const data = await res.json();
        if (data.sent) {
          const dtNow = new Date();
          const newMessage = {
            sender: { username: currentUser.username },
            receiver: { username: otherUser.username },
            content,
            createdAt: dtNow,
          };
          console.log("newMessage", newMessage);
          setConversation((prev) => [...prev, newMessage]);
        }
      } catch (err) {
        console.error(err);
      }
    };
    submit();
  }

  return (
    <>
      <form onSubmit={handleSubmitMessage} method="POST">
        <label htmlFor="message">
          Send a message:
          <input type="text" name="message" id="message" />
        </label>
        <button className="button alt" type="submit">
          Send
        </button>
      </form>
    </>
  );
}
