import React from "react";
import { connect } from "react-redux";
import UserItem from "./UserItem";
import styles from "../styles/UserList.module.css";

const UserList = ({ users, filter }) => {
  const filteredUsers = users.filter((u) =>
    u.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <div className={styles.list}>
      {filteredUsers.map((u) => (
        <UserItem key={u} name={u} />
      ))}
    </div>
  );
};

const mapStateToProps = (state) => ({
  users: state.users,
  filter: state.filter,
});

export default connect(mapStateToProps)(UserList);
