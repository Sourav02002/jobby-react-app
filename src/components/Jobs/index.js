import {Component} from 'react'
import './index.css'
import {IoSearchOutline} from 'react-icons/io5'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import Profile from '../Profile'
import JobCardItem from '../JobCardItem'
import FailureView from '../FailureView'

const apiStatusConstants = {
  success: 'SUCCESS',
  loading: 'LOADING',
  failure: 'FAILURE',
  initial: 'INITIAL',
  emptyList: 'EMPTY',
}

class Jobs extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    searchInput: '',
    salaryRange: '',
    empTypes: [],
    jobsList: [],
  }

  componentDidMount() {
    this.getJobs()
  }

  getJobs = async () => {
    this.setState({
      apiStatus: apiStatusConstants.loading,
    })
    const {searchInput, salaryRange, empTypes} = this.state

    const empTypesJoinString = empTypes.join(',')

    const jwtToken = Cookies.get('jwt_token')

    const url = `https://apis.ccbp.in/jobs?employment_type=${empTypesJoinString}&minimum_package=${salaryRange}&search=${searchInput}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    try {
      const response = await fetch(url, options)
      const data = await response.json()

      if (data.jobs.length === 0) {
        this.setState({
          apiStatus: apiStatusConstants.emptyList,
        })
      } else {
        this.setState({
          apiStatus: apiStatusConstants.success,
          jobsList: data.jobs,
        })
      }
    } catch (error) {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  onChangeSearchInput = event => {
    this.setState({
      searchInput: event.target.value,
    })
  }

  onClickSearchBtn = () => {
    this.getJobs()
  }

  onChangeRadio = event => {
    this.setState(
      {
        salaryRange: event.target.value,
      },
      this.getJobs,
    )
  }

  onChangeCheckbox = event => {
    const {empTypes} = this.state
    if (!empTypes.includes(event.target.value)) {
      this.setState(
        prevState => ({
          empTypes: [...prevState.empTypes, event.target.value],
        }),
        this.getJobs,
      )
    } else {
      const filteredList = empTypes.filter(
        eachItem => eachItem !== event.target.value,
      )
      this.setState(
        {
          empTypes: filteredList,
        },
        this.getJobs,
      )
    }
  }

  renderSuccessView = () => {
    const {jobsList} = this.state

    return (
      <ul className="job-cards-container">
        {jobsList.map(eachJob => (
          <JobCardItem key={eachJob.id} jobDetails={eachJob} />
        ))}
      </ul>
    )
  }

  renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  onClickRetry = () => {
    this.getJobs()
  }

  renderFailureView = () => <FailureView onClickRetry={this.onClickRetry} />

  renderNoJobsView = () => (
    <div className="failure-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
        className="failure-view-img"
      />
      <h1 className="failure-heading">No Jobs Found</h1>
      <p className="failure-description">
        We could not find any jobs. Try other filters.
      </p>
      <button type="button" onClick={this.onClickRetry} className="retry-btn">
        Retry
      </button>
    </div>
  )

  renderViews = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.loading:
        return this.renderLoadingView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.emptyList:
        return this.renderNoJobsView()
      default:
        return null
    }
  }

  render() {
    const {employmentTypesList, salaryRangesList} = this.props
    const {searchInput} = this.state

    return (
      <div className="">
        <Header />
        <div className="jobs-main-container">
          <div className="profile-checkbox-and-radio-items-container">
            <div className="jobs-input-container-sm">
              <input
                value={searchInput}
                onChange={this.onChangeSearchInput}
                className="search-bar-el"
                placeholder="Search"
                type="search"
              />
              <button
                data-testid="searchButton"
                onClick={this.onClickSearchBtn}
                type="button"
                className="search-btn"
              >
                <IoSearchOutline />
              </button>
            </div>
            <Profile />
            <hr />
            <div className="checkbox-main-container">
              <h1 className="checkbox-heading">Types of Employment</h1>
              <ul className="emp-types-ul-list-container">
                {employmentTypesList.map(eachEmpType => (
                  <li
                    key={eachEmpType.employmentTypeId}
                    className="emp-type-li-container"
                  >
                    <input
                      onChange={this.onChangeCheckbox}
                      value={eachEmpType.employmentTypeId}
                      id={eachEmpType.employmentTypeId}
                      className="checkbox-el"
                      type="checkbox"
                    />
                    <label
                      className="emp-type-label"
                      htmlFor={eachEmpType.employmentTypeId}
                    >
                      {eachEmpType.label}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
            <hr />
            <div className="checkbox-main-container">
              <h1 className="checkbox-heading">Salary Range</h1>
              <ul className="emp-types-ul-list-container">
                {salaryRangesList.map(eachSalItem => (
                  <li
                    key={eachSalItem.salaryRangeId}
                    className="emp-type-li-container"
                  >
                    <input
                      name="salary"
                      value={eachSalItem.salaryRangeId}
                      onChange={this.onChangeRadio}
                      id={eachSalItem.salaryRangeId}
                      className="checkbox-el"
                      type="radio"
                    />
                    <label
                      className="emp-type-label"
                      htmlFor={eachSalItem.salaryRangeId}
                    >
                      {eachSalItem.label}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="jobs-container">
            <div className="jobs-input-container-lg">
              <input
                value={searchInput}
                onChange={this.onChangeSearchInput}
                className="search-bar-el"
                placeholder="Search"
                type="search"
              />
              <button
                data-testid="searchButton"
                onClick={this.onClickSearchBtn}
                type="button"
                className="search-btn"
              >
                <IoSearchOutline />
              </button>
            </div>
            {this.renderViews()}
          </div>
        </div>
      </div>
    )
  }
}

export default Jobs
