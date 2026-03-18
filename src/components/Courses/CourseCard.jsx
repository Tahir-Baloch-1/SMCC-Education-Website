import React from 'react';

const CourseCard = ({ course, onEnroll, isEnrolling }) => {
  return (
    <div className="course-detail-card">
      <div className="course-detail-image">
        <img src={course.image} alt={course.title} />
        <span className={`course-badge badge-${course.badgeColor}`}>
          {course.badge}
        </span>
      </div>
      <div className="course-detail-content">
        <div className="course-header">
          <div>
            <p className="course-subtitle">{course.subtitle}</p>
            <h3>{course.title}</h3>
          </div>
          <div className="course-rating">
            <span className="material-symbols-outlined">star</span>
            <span>{course.rating}</span>
          </div>
        </div>
        
        <p className="course-description">{course.description}</p>
        
        <div className="course-features">
          {course.features.map((feature, index) => (
            <div key={index} className="feature-item">
              <span className="material-symbols-outlined">check_circle</span>
              <span>{feature}</span>
            </div>
          ))}
        </div>
        
        <div className="course-footer">
          <div className="course-meta">
            <div className="meta-item">
              <span className="meta-label">Duration</span>
              <span className="meta-value">{course.duration}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Certification</span>
              <span className="meta-value">{course.certification}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Fee</span>
              <span className="meta-value meta-fee">{course.fee}</span>
            </div>
          </div>
          <button 
            className={`btn btn-primary ${isEnrolling ? 'loading' : ''}`}
            onClick={() => onEnroll(course.id)}
            disabled={isEnrolling}
          >
            {isEnrolling ? 'Processing...' : 'Enroll Now'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;