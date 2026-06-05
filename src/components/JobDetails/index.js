import {Component} from 'react'
import './index.css'
import Cookies from 'js-cookie'
import {IoMdStar} from 'react-icons/io'
import {MdEmail} from 'react-icons/md'
import {IoLocationSharp} from 'react-icons/io5'
import {FiExternalLink} from 'react-icons/fi'
import Header from '../Header'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class JobDetails extends Component {
  state = {
    jobDetails: {},
    similarJobs: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({
      apiStatus: apiStatusConstants.loading,
    })
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const {match} = this.props
    const {params} = match
    const {id} = params

    const url = `https://apis.ccbp.in/jobs/${id}`
    try {
      const response = await fetch(url, options)
      const data = await response.json()
      console.log(data)
      const updatedJobDetails = {
        companyLogoUrl: data.job_details.company_logo_url,
        companyWebsiteUrl: data.job_details.company_website_url,
        employmentType: data.job_details.employment_type,
        jobDescription: data.job_details.job_description,
        lifeAtCompany: data.job_details.life_at_company,
        location: data.job_details.location,
        packagePerAnum: data.job_details.package_per_annum,
        rating: data.job_details.rating,
        skills: data.job_details.skills,
        title: data.job_details.title,
      }

      const updatedSimilarJobs = data.similar_jobs.map(eachSimilarJob => ({
        companyLogoUrl: eachSimilarJob.company_logo_url,
        employmentType: eachSimilarJob.employment_type,
        id: eachSimilarJob.id,
        jobDescription: eachSimilarJob.job_description,
        location: eachSimilarJob.location,
        rating: eachSimilarJob.rating,
        title: eachSimilarJob.title,
      }))
      console.log(updatedSimilarJobs)
      this.setState({
        apiStatus: apiStatusConstants.success,
        jobDetails: updatedJobDetails,
        similarJobs: updatedSimilarJobs,
      })
    } catch (error) {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  renderSuccessView = () => {
    const {jobDetails, similarJobs} = this.state
    const {skills} = jobDetails

    return (
      <>
        <div className="job-card job-card-ext">
          <div className="company-logo-and-role-rating-container">
            <img
              src={jobDetails.companyLogoUrl}
              className="company-logo"
              alt="job details company logo"
            />
            <div className="role-and-ratings-container">
              <h1 className="role">{jobDetails.title}</h1>
              <div className="rating-container">
                <IoMdStar className="star-img" />
                <h1 className="rating-text">{jobDetails.rating}</h1>
              </div>
            </div>
          </div>
          <div className="location-emptype-and-salary-container">
            <div className="location-and-emptype-container">
              <div className="location-container">
                <IoLocationSharp className="location-icon" />
                <p className="">{jobDetails.location}</p>
              </div>
              <div className="location-container">
                <MdEmail className="location-icon" />
                <p className="">{jobDetails.employmentType}</p>
              </div>
            </div>
            <h1 className="package">{jobDetails.packagePerAnum}</h1>
          </div>
          <hr className="hr-line" />
          <div className="job-description-container">
            <div className="description-heading-container">
              <h1 className="job-description-heading">Description</h1>
              <a
                className="visit-anchor-tag"
                href={jobDetails.companyWebsiteUrl}
              >
                Visit <FiExternalLink />
              </a>
            </div>
            <p className="job-description">{jobDetails.jobDescription}</p>
          </div>
          <h1 className="skills-heading">Skills</h1>
          <ul className="skills-container">
            {skills.map(eachSkill => (
              <li key={eachSkill.name} className="skill-item-container">
                <img
                  src={eachSkill.image_url}
                  alt={eachSkill.name}
                  className="skill-img"
                />
                <p className="skill-text">{eachSkill.name}</p>
              </li>
            ))}
          </ul>
          <h1 className="skills-heading life-heading">Life at Company</h1>
          <div className="life-at-company-container">
            <p className="job-description life-at-company-description">
              {jobDetails.lifeAtCompany.description}
            </p>
            <img
              src={jobDetails.lifeAtCompany.image_url}
              className="life-at-company-img"
              alt="life at company"
            />
          </div>
        </div>
        <h1 className="skills-heading">Similar Jobs</h1>
        <ul className="similar-jobs-container">
          {similarJobs.map(eachSimilarJob => (
            <li key={eachSimilarJob.id} className="job-card similar-job-card">
              <div className="company-logo-and-role-rating-container">
                <img
                  src={eachSimilarJob.companyLogoUrl}
                  className="company-logo"
                  alt=""
                />
                <div className="role-and-ratings-container">
                  <h1 className="role">{eachSimilarJob.title}</h1>
                  <div className="rating-container">
                    <IoMdStar className="star-img" />
                    <h1 className="rating-text">{eachSimilarJob.rating}</h1>
                  </div>
                </div>
              </div>
              <div className="location-emptype-and-salary-container">
                <div className="location-and-emptype-container">
                  <div className="location-container">
                    <IoLocationSharp className="location-icon" />
                    <p className="location-text">{eachSimilarJob.location}</p>
                  </div>
                  <div className="location-container">
                    <MdEmail className="location-icon" />
                    <p className="location-text">
                      {eachSimilarJob.employmentType}
                    </p>
                  </div>
                </div>
                <h1 className="package">{eachSimilarJob.packagePerAnnum}</h1>
              </div>
              <hr className="hr-line" />
              <div className="job-description-container">
                <h1 className="job-description-heading">Description</h1>
                <p className="job-description">
                  {eachSimilarJob.jobDescription}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </>
    )
  }

  renderViews = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccessView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="job-details-main-container">
        <Header />
        {this.renderViews()}
      </div>
    )
  }
}

export default JobDetails
