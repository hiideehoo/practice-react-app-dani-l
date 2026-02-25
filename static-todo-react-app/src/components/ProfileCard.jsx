import React from 'react';

function ProfileCard({name, age, bio}) {
    return <p className="profile" border="1px">Name: {name}<br/>Age: {age}<br/>Bio: {bio}</p>
};

export default ProfileCard;