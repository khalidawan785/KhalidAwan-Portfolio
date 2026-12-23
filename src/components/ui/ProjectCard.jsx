import React, { useRef, useState } from 'react';
import { ExternalLink, Github, TrendingUp } from 'lucide-react';

const ProjectCard = ({ project, onDetails }) => {
  const { title, description, image, technologies, metrics, demoUrl, githubUrl, category } = project;
  const FRAME_HEIGHT = 220;
  const imgRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [scrollDistance, setScrollDistance] = useState(0);

  // How far the full-page screenshot can move up inside the frame
  const measure = () => {
    if (imgRef.current) setScrollDistance(Math.max(0, imgRef.current.offsetHeight - FRAME_HEIGHT));
  };
  // Scroll at a steady speed so long pages don't fly past
  const scrollSeconds = Math.max(2, scrollDistance / 350);

  return (
    <div
      className="group"
      style={{
        background: '#0f0f0f',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '16px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        transition: 'border-color 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94), box-shadow 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        willChange: 'transform',
      }}
    >
      {/* Image Section */}
      <div
        style={{ position: 'relative', height: `${FRAME_HEIGHT}px`, overflow: 'hidden', flexShrink: 0 }}
        onMouseEnter={() => { measure(); setHovered(true); }}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          ref={imgRef}
          src={image}
          alt={title}
          loading="lazy"
          onLoad={measure}
          style={{
            display: 'block',
            width: '100%',
            height: 'auto',
            transform: hovered ? `translateY(-${scrollDistance}px)` : 'translateY(0)',
            transition: hovered
              ? `transform ${scrollSeconds}s linear`
              : 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            willChange: 'transform',
          }}
        />

        {/* Dark overlay */}
        <div style={{ position: 'absolute', inset: 0, background: hovered ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,0.25)', transition: 'background 0.4s ease', pointerEvents: 'none' }} />

        {/* Category Badge */}
        <div style={{ position: 'absolute', top: '12px', left: '12px' }}>
          <span style={{
            padding: '4px 12px',
            fontSize: '11px',
            fontWeight: 500,
            color: '#ffffff',
            background: 'rgba(0,0,0,0.55)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '999px',
          }}>
            {category}
          </span>
        </div>

        {/* Action Buttons */}
        <div style={{ position: 'absolute', bottom: '12px', right: '12px', display: 'flex', gap: '8px' }}>
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="View Demo"
              style={{
                padding: '8px',
                background: 'rgba(0,0,0,0.55)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background 0.3s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(168,255,141,0.2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.55)'}
            >
              <ExternalLink size={15} color="#ffffff" />
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="View Code"
              style={{
                padding: '8px',
                background: 'rgba(0,0,0,0.55)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background 0.3s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(168,255,141,0.2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.55)'}
            >
              <Github size={15} color="#ffffff" />
            </a>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1, gap: '16px' }}>

        {/* Title & Description */}
        <div>
          <h3
            className="group-hover:text-[#A8FF8D]"
            style={{ fontSize: '18px', fontWeight: 600, color: '#ffffff', marginBottom: '8px', transition: 'color 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
          >
            {title}
          </h3>
          <p style={{
            fontSize: '13px',
            color: 'rgba(255,255,255,0.45)',
            lineHeight: '1.6',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>
            {description}
          </p>
        </div>

        {/* Tech Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {technologies.map((tech, index) => (
            <span key={index} style={{
              padding: '4px 12px',
              fontSize: '11px',
              fontWeight: 500,
              color: '#A8FF8D',
              background: 'rgba(168,255,141,0.08)',
              border: '1px solid rgba(168,255,141,0.2)',
              borderRadius: '6px',
            }}>
              {tech}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={onDetails}
          aria-label={`View details of ${title}`}
          className="mt-auto self-start text-sm font-medium text-primary hover:underline cursor-pointer"
        >
          View details →
        </button>

        {/* Metrics - pinned to bottom */}
        {metrics && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            paddingTop: '12px',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            marginTop: 'auto',
          }}>
            <TrendingUp size={15} color="#A8FF8D" />
            <span style={{ fontSize: '13px', fontWeight: 500, color: '#A8FF8D' }}>{metrics}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;