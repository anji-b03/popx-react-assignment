import "../App.css";

function Profile() {
  return (
    <div className="mobile-container">
      <h2 className="title">Account Settings</h2>

      <div className="profile-info">
        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          className="profile-img"
        />

        <div>
          <h3>Marry Doe</h3>
          <p>Marry@gmail.com</p>
        </div>
      </div>

      <p className="description">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
        Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
        Dolore Magna Aliquyam Erat.
      </p>

      <hr />
    </div>
  );
}

export default Profile;