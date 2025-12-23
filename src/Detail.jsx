import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';

const Detail = () => {
    const [user, setUser] = useState(null);
    const params = useParams();

    const getUser = async () => {
        try {
            const res = await fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`);
            const response = await res.json();
            setUser(response);
        } catch (e) {
            console.error(e);
        }
    };

    useEffect(() => {
        getUser();
    }, [params.id]);

    if (!user) return null;

    return (
        <ul>
            <li><h1>{user.name}</h1></li>
            <li><h2>{user.username}</h2></li>
            <li><h2>{user.email}</h2></li>
            <li><h2>phone: {user.phone}</h2></li>
            <li><h2>website: {user.website}</h2></li>
            <Link to="/">go home</Link>
        </ul>
    )
}

export default Detail;