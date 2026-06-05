import {Component} from 'react'
import './index.css'
import {Link} from 'react-router-dom'
import Header from '../Header'

class Home extends Component {
  onClickFindJobs = () => {
    const {history} = this.props
    history.push('/jobs')
  }

  render() {
    return (
      <div className="home-main-container">
        <Header />
        <div className="home-text-container">
          <h1 className="home-heading">Find The Job That Fits Your Life</h1>
          <p className="home-description">
            Millions of people are searching for jobs, salary information,
            company reviews. Find the job that fits your abilities and
            potential.
          </p>
          <Link to="/jobs" className="findme-home-btn">
            Find Jobs
          </Link>
        </div>
      </div>
    )
  }
}

export default Home
