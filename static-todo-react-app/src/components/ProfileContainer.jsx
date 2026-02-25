import React from 'react';
import ProfileCard from './ProfileCard.jsx';

function ProfileContainer({userProfiles}) {
    return userProfiles.map((user) => <ProfileCard key={user.name} name={user.name} age={user.age} bio={user.bio}/>)
}

export default ProfileContainer;