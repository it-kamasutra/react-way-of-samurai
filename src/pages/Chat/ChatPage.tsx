import React from 'react'

// The websocket chat (wss://social-network.samuraijs.com/handlers/ChatHandler.ashx) belonged to the
// old samuraijs backend and is not part of the Social Network API on APIHub, so the page is a stub.
// The previous implementation is in git history (pages/Chat/ChatPage.tsx, api/chat-api.ts, redux/chat-reducer.ts).
const ChatPage: React.FC = () => {
    return <div>
        <h2>Chat</h2>
        <p>The chat is not available in the new Social Network API.</p>
    </div>
}

export default ChatPage
