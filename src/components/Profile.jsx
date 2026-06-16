import React from 'react';
import '../styles/Profile.css';

// Profile component renders a user's profile card when `show` is true.
class Profile extends React.Component {
  render() {
    const { person, show } = this.props;

    // When the parent decides not to show the profile, return null to render nothing.
    if (!show) {
      return null;
    }

    return (
      <div className="profile-card">
        <div className="profile-content">
          <img src={person.imgSrc} alt={person.fullName} className="profile-image" />
          <h2 className="profile-name">{person.fullName}</h2>
          <p className="profile-profession">{person.profession}</p>
          <p className="profile-bio">{person.bio}</p>
        </div>
      </div>
    );
  }
}

export default Profile;
