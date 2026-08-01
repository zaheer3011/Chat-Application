import { createContext, useContext, useEffect, useState } from "react"
import React from "react";
import { AuthContext } from "./AuthContext";
import toast from "react-hot-toast";

export const ChatContext = createContext();

export const ChatProvider = ({children}) => {

    const[messages, setMessages] = useState([]);
    const[users, setUsers] = useState([]);
    const[selectedUser, setSelectedUser] = useState(null);
    const[unSeenMessage, setUnSeenMessage] = useState({});

    const { socket, axios } = useContext(AuthContext);


    const getUsers = async () => {
        try {
            const { data } = await axios.get(`/api/messages/users`);
            if(data.success) {
                setUsers(data.users)
                setUnSeenMessage(data.unSeenMessages);
            }
        }

        catch(error) {
            toast.error(error.message);
        }
    }

     // function to get messages from selected user

     const getMessages = async (userId) => {

        try {
            const { data } = await axios.get(`/api/messages/${userId}`);
            if(data.success) {
                setMessages(data.message);
            }
        }

        catch(error) {
            toast.error(error.message);
        }
     }

    // function to send message to selected user

    const sendMessage = async (messageData) => {
        try {

            if(!selectedUser) return;

            const { data } = await axios.post(`/api/messages/send/${selectedUser._id}`, messageData);
            if(data.success) {
                setMessages((prevMessages) => [...prevMessages, data.newMessage ])
            }

            else {
                toast.error(data.message);
            }
        }

        catch(error) {
            toast.error(error.message);
        }
    }


    // function to subscribe to messages for selected User

    const SubscribeToMessages = async () => {
        if(!socket) return;

        socket.on("newMessage", async (newMessage) => {
            if(selectedUser && newMessage.senderId === selectedUser._id) {
                newMessage.seen = true;
                setMessages((prevMessages) => [...prevMessages, newMessage]);
                await axios.put(`/api/messages/mark/${newMessage._id}`);
            }
            else {
                setUnSeenMessage((prevUnSeenMessages) =>({
                    ...prevUnSeenMessages, [newMessage.senderId] : prevUnSeenMessages[newMessage.senderId] ? prevUnSeenMessages[newMessage.senderId] + 1 : 1
                }))
            }
        })
    } 

    // function for unsubscribe from messages

    const UnsubscribeMessages = () => {
        if(socket) socket.off("newMessage");
    } 
     
    useEffect(() => {
        SubscribeToMessages();
        return () => UnsubscribeMessages();
    }, [socket, selectedUser])

    const value = {
        messages, users, selectedUser, getUsers, getMessages, sendMessage, setSelectedUser, unSeenMessage, setUnSeenMessage
    }

    return (
        <ChatContext.Provider value={value}>
            { children }
        </ChatContext.Provider>
    )
}