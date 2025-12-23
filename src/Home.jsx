import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    const [users, setUsers] = useState([]);

    const getUsers = async () => {
        try {
            const res = await fetch('https://jsonplaceholder.typicode.com/users');
            const response = await res.json();
            setUsers(response);
        } catch (e) {
            console.error(e);
        }
    };

    useEffect(() => {
        getUsers();
    }, []);

    return (
        <div>
            {users.map((user) => (
                <Link to={`/detail/${user.id}`} key={user.id}>
                    <h2>{user.username}</h2>
                </Link>
            ))}
        </div>
    );
}

export default Home;