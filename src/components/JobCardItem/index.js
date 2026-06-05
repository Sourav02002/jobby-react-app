import {Component} from 'react'
import {IoMdStar} from 'react-icons/io'
import {IoLocationSharp} from 'react-icons/io5'
import {MdEmail} from 'react-icons/md'
import {Link} from 'react-router-dom'

import './index.css'

class JobCardItem extends Component {
  render() {
    const {jobDetails} = this.props

    const updatedJobDetails = {
      companyJobUrl: jobDetails.company_logo_url,
      employmentType: jobDetails.employment_type,
      id: jobDetails.id,
      jobDescription: jobDetails.job_description,
      location: jobDetails.location,
      packagePerAnnum: jobDetails.package_per_annum,
      rating: jobDetails.rating,
      title: jobDetails.title,
    }

    return (
      <Link to={`/jobs/${updatedJobDetails.id}`}>
        <li className="job-card">
          <div className="company-logo-and-role-rating-container">
            <img
              src={updatedJobDetails.companyJobUrl}
              className="company-logo"
              alt="company logo"
            />
            <div className="role-and-ratings-container">
              <h1 className="role">{updatedJobDetails.title}</h1>
              <div className="rating-container">
                <IoMdStar className="star-img" />
                <p className="rating-text">{updatedJobDetails.rating}</p>
              </div>
            </div>
          </div>
          <div className="location-emptype-and-salary-container">
            <div className="location-and-emptype-container">
              <div className="location-container">
                <IoLocationSharp className="location-icon" />
                <p className="location-text">{updatedJobDetails.location}</p>
              </div>
              <div className="location-container">
                <MdEmail className="location-icon" />
                <p className="location-text">
                  {updatedJobDetails.employmentType}
                </p>
              </div>
            </div>
            <h1 className="package">{updatedJobDetails.packagePerAnnum}</h1>
          </div>
          <hr className="hr-line" />
          <div className="job-description-container">
            <h1 className="job-description-heading">Description</h1>
            <p className="job-description">
              {updatedJobDetails.jobDescription}
            </p>
          </div>
        </li>
      </Link>
    )
  }
}

export default JobCardItem
