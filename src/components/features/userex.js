import { useState, useEffect } from "react";

function UserEx() {
    const [users, setUsers] = useState([])

    useEffect(() => {
        fetch("https://reimagined-dollop-future-backend.onrender.com/api/v1/user")
            .then(res => res.json())
            .then(data => setUsers(data));
    }, [])

    return (
        <div>
            {users.map(user => (
                <p key={user.id} >{user.name}</p>
            ))}
        </div>
    )
}

export default UserEx