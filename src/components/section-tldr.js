import React, { Fragment } from 'react'

import PropTypes from 'prop-types'

import './section-tldr.css'

const SectionTldr = (props) => {
  return (
    <div className="section-tldr-section-tldr">
      <div className="section-tldr-classcontainergreylight1">
        <div className="section-tldr-classcontainergreylight2">
          <div className="section-tldr-frame107">
            <span className="section-tldr-text10">
              {props.text ?? (
                <Fragment>
                  <span className="section-tldr-text18">
                    <span className="section-tldr-text19">/TLDR;</span>
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                    <br></br>
                    <span className="section-tldr-text22">
                      In a rush? This page is available in two other formats
                      specifically designed for
                    </span>
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </span>
                </Fragment>
              )}
            </span>
          </div>
        </div>
        <div className="section-tldr-classcontainergreylight3">
          <div className="section-tldr-frame108">
            <span className="section-tldr-text11">
              {props.text1 ?? (
                <Fragment>
                  <span className="section-tldr-text13">
                    <span className="section-tldr-text14">
                      Recruiters/Agency
                    </span>
                    <br></br>
                    <span className="section-tldr-text16">
                      Fast and direct access to your created personas.
                    </span>
                    <br></br>
                  </span>
                </Fragment>
              )}
            </span>
          </div>
          <img
            alt={props.tablericonarrowuprightAlt}
            src={props.tablericonarrowuprightSrc}
            className="section-tldr-tablericonarrowupright1"
          />
        </div>
        <div className="section-tldr-classcontainergreylight4">
          <div className="section-tldr-frame109">
            <span className="section-tldr-text12">
              {props.text2 ?? (
                <Fragment>
                  <span className="section-tldr-text24">
                    <span className="section-tldr-text25">
                      Businesses/Contract Work
                    </span>
                    <br></br>
                    <span className="section-tldr-text27">
                      Test uploaded image or imported Figma designs
                    </span>
                    <br className="section-tldr-text28"></br>
                    <span className="section-tldr-text29">
                      Test concepts and ideas for new products or features
                    </span>
                  </span>
                </Fragment>
              )}
            </span>
          </div>
          <img
            alt={props.tablericonarrowuprightAlt1}
            src={props.tablericonarrowuprightSrc1}
            className="section-tldr-tablericonarrowupright2"
          />
        </div>
      </div>
    </div>
  )
}

SectionTldr.defaultProps = {
  text1: undefined,
  tablericonarrowuprightAlt: 'tablericonarrowupright1122',
  text: undefined,
  text2: undefined,
  tablericonarrowuprightAlt1: 'tablericonarrowupright1122',
  tablericonarrowuprightSrc: '/external/tablericonarrowupright1122-2sq.svg',
  tablericonarrowuprightSrc1: '/external/tablericonarrowupright1122-y5mc.svg',
}

SectionTldr.propTypes = {
  text1: PropTypes.element,
  tablericonarrowuprightAlt: PropTypes.string,
  text: PropTypes.element,
  text2: PropTypes.element,
  tablericonarrowuprightAlt1: PropTypes.string,
  tablericonarrowuprightSrc: PropTypes.string,
  tablericonarrowuprightSrc1: PropTypes.string,
}

export default SectionTldr
