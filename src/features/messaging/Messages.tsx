import { CheckCheck, Phone, Send, Video } from "lucide-react";
import type { MessageThread } from "../../types/domain";
import { Avatar } from "../../components/ui/Avatar";
import { Button } from "../../components/ui/Button";

export function Messages({ threads }: { threads: MessageThread[] }) {
  const active = threads[0];
  return (
    <main className="messages-view">
      <section className="panel thread-list">
        <h1>Messages</h1>
        {threads.map((thread) => (
          <button className={thread.id === active.id ? "thread active" : "thread"} key={thread.id}>
            <Avatar src={thread.avatar} name={thread.name} size="sm" presence={thread.presence} />
            <span><b>{thread.name}</b><small>{thread.typing ? "typing..." : thread.messages[thread.messages.length - 1]?.body}</small></span>
            {thread.unread > 0 && <i>{thread.unread}</i>}
          </button>
        ))}
      </section>
      <section className="panel chat-panel">
        <header>
          <Avatar src={active.avatar} name={active.name} presence={active.presence} />
          <div><h2>{active.name}</h2><p>Usually replies within 20 minutes</p></div>
          <Button icon={<Phone size={17} />} />
          <Button icon={<Video size={17} />} />
        </header>
        <div className="message-stack">
          {active.messages.map((message) => (
            <div className={message.fromMe ? "bubble mine" : "bubble"} key={message.id}>
              <p>{message.body}</p>
              <span>{message.time} {message.fromMe && <CheckCheck size={14} />}</span>
            </div>
          ))}
          {active.typing && <div className="typing"><span /><span /><span /></div>}
        </div>
        <form className="message-compose">
          <input placeholder="Write a message" />
          <Button icon={<Send size={17} />} variant="primary">Send</Button>
        </form>
      </section>
    </main>
  );
}
