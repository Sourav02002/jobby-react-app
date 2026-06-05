import {Component} from 'react'
import './index.css'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

class Login extends Component {
  state = {
    username: '',
    password: '',
    isValidCred: true,
    errorMsg: '',
  }

  onSubmitSuccess = data => {
    const {history} = this.props
    this.setState({
      isValidCred: true,
      errorMsg: '',
    })
    const jwtToken = data.jwt_token
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onSubmitForm = async event => {
    const {username, password} = this.state
    event.preventDefault()
    const userDetails = {
      username,
      password,
    }
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      this.onSubmitSuccess(data)
    } else {
      this.setState({
        errorMsg: data.error_msg,
        isValidCred: false,
      })
    }
  }

  onChangeUsername = event => {
    this.setState({
      username: event.target.value,
    })
  }

  onChangePassword = event => {
    this.setState({
      password: event.target.value,
    })
  }

  render() {
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    const {username, password, errorMsg, isValidCred} = this.state
    return (
      <div className="login-form-main-container">
        <form onSubmit={this.onSubmitForm} className="form-container">
          <div className="logo-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
              className="logo"
            />
          </div>
          <div className="input-container">
            <label className="label-el" htmlFor="username">
              USERNAME
            </label>
            <input
              placeholder="Username"
              value={username}
              onChange={this.onChangeUsername}
              type="text"
              id="username"
              className="input-el"
            />
          </div>
          <div className="input-container">
            <label className="label-el" htmlFor="password">
              PASSWORD
            </label>
            <input
              placeholder="Password"
              value={password}
              type="password"
              onChange={this.onChangePassword}
              id="password"
              className="input-el"
            />
          </div>
          <button type="submit" className="login-btn">
            Login
          </button>
          <p className="error-msg">{isValidCred ? '' : errorMsg}</p>
        </form>
      </div>
    )
  }
}

export default Login
