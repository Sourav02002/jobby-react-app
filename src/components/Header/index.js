import {Component} from 'react'
import {withRouter, Link} from 'react-router-dom'
import './index.css'
import {IoMdHome} from 'react-icons/io'
import {MdEmail} from 'react-icons/md'
import {FiLogOut} from 'react-icons/fi'

import Cookies from 'js-cookie'

class Header extends Component {
  onClickLogout = () => {
    const {history} = this.props
    Cookies.remove('jwt_token')
    history.push('/login')
  }

  render() {
    return (
      <nav className="navbar">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="logo"
          />
        </Link>

        <div className="nav-items-sm-container">
          <Link to="/">
            <IoMdHome className="icon" />
          </Link>

          <MdEmail className="icon" />

          <FiLogOut onClick={this.onClickLogout} className="icon logout-icon" />
        </div>

        <div className="home-and-jobs-lg-container">
          <Link className="link-text" to="/">
            <h1 className="navitem-text">Home</h1>
          </Link>
          <Link className="link-text" to="/jobs">
            <h1 className="navitem-text">Jobs</h1>
          </Link>
        </div>

        <button
          onClick={this.onClickLogout}
          type="button"
          className="logout-btn"
        >
          Logout
        </button>
      </nav>
    )
  }
}

export default withRouter(Header)
