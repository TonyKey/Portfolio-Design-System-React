import React, { Fragment } from 'react'

import { Helmet } from 'react-helmet'

import Header from '../components/header'
import HeroHeader from '../components/hero-header'
import HeroMain from '../components/hero-main'
import SectionTldr from '../components/section-tldr'
import SectionClientLogos from '../components/section-client-logos'
import SectionHeader from '../components/section-header'
import Idchatbotinitial from '../components/idchatbotinitial'
import SectionSpacerCentredBlock from '../components/section-spacer-centred-block'
import SectionFeature from '../components/section-feature'
import FiftyFiftySpacer from '../components/fifty-fifty-spacer'
import SectionTextleftImgright from '../components/section-textleft-imgright'
import QuadStats from '../components/quad-stats'
import SectionTextleftImgright1 from '../components/section-textleft-imgright1'
import ChatBot from '../components/chat-bot'
import './components.css'

const Components = (props) => {
  return (
    <div className="components-container10">
      <Helmet>
        <title>Components - Portfolio Design System</title>
        <meta
          property="og:title"
          content="Components - Portfolio Design System"
        />
      </Helmet>
      <Header
        text={
          <Fragment>
            <span className="components-text100">
              <span className="components-text101">TonyKey</span>
              <span>.design</span>
            </span>
          </Fragment>
        }
        text1={
          <Fragment>
            <span className="components-text103">About</span>
          </Fragment>
        }
        text2={
          <Fragment>
            <span className="components-text104">Process</span>
          </Fragment>
        }
        text3={
          <Fragment>
            <span className="components-text105">Experience</span>
          </Fragment>
        }
        text4={
          <Fragment>
            <span className="components-text106">Case Studies</span>
          </Fragment>
        }
        text5={
          <Fragment>
            <span className="components-text107">Contact</span>
          </Fragment>
        }
        text6={
          <Fragment>
            <span className="components-text108">Customer Portal</span>
          </Fragment>
        }
      ></Header>
      <HeroHeader
        text={
          <Fragment>
            <span className="components-text109">
              <span className="components-text110">UX/Product Designer</span>
              <br></br>
            </span>
          </Fragment>
        }
        text1={
          <Fragment>
            <span className="components-text112">
              <span>
                Works directly with Figma via the plugin.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </span>
              <br></br>
              <span>Send your figma frames directly to projects.</span>
              <br></br>
            </span>
          </Fragment>
        }
        text2={
          <Fragment>
            <span className="components-text117">
              <span className="components-text118">Skills and Software</span>
              <br></br>
            </span>
          </Fragment>
        }
        text3={
          <Fragment>
            <span className="components-text120">
              <span>Fast and direct access to your created personas.</span>
              <br></br>
              <span>Reuse and improve on user personas across projects.</span>
              <br></br>
              <span>Get instant feedback and user information.</span>
            </span>
          </Fragment>
        }
        text4={
          <Fragment>
            <span className="components-text126">
              <span className="components-text127">Experience</span>
              <br></br>
            </span>
          </Fragment>
        }
        text5={
          <Fragment>
            <span className="components-text129">
              <span>Test uploaded image or imported Figma designs</span>
              <br></br>
              <span>Test concepts and ideas for new products or features</span>
            </span>
          </Fragment>
        }
      ></HeroHeader>
      <HeroMain
        text={
          <Fragment>
            <span className="components-text133">PORTFOLIO</span>
          </Fragment>
        }
        text1={
          <Fragment>
            <span className="components-text134">
              <span>Digital/AI Product-</span>
              <br></br>
              <span>Designer</span>
            </span>
          </Fragment>
        }
        text2={
          <Fragment>
            <span className="components-text138">PRODUCT DESIGN</span>
          </Fragment>
        }
        text3={
          <Fragment>
            <span className="components-text139">
              I design market leading enterprise software used by Fortune 500
              customers
            </span>
          </Fragment>
        }
        text4={
          <Fragment>
            <span className="components-text140">
              I have consistently delivered focused business centric UX/UI
              design to enterprise companies for over 25 years.
            </span>
          </Fragment>
        }
        text5={
          <Fragment>
            <span className="components-text141">
              Companies currently being served by products I work on:
            </span>
          </Fragment>
        }
        text6={
          <Fragment>
            <span className="components-text142">&lt;High Level CTA&gt;</span>
          </Fragment>
        }
      ></HeroMain>
      <SectionTldr
        text={
          <Fragment>
            <span className="components-text143">
              <span className="components-text144">/TLDR;</span>
              <span>
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </span>
              <br></br>
              <span className="components-text147">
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
        }
        text1={
          <Fragment>
            <span className="components-text149">
              <span className="components-text150">Recruiters/Agency</span>
              <br></br>
              <span className="components-text152">
                Fast and direct access to your created personas.
              </span>
              <br></br>
            </span>
          </Fragment>
        }
        text2={
          <Fragment>
            <span className="components-text154">
              <span className="components-text155">
                Businesses/Contract Work
              </span>
              <br></br>
              <span className="components-text157">
                Test uploaded image or imported Figma designs
              </span>
              <br className="components-text158"></br>
              <span className="components-text159">
                Test concepts and ideas for new products or features
              </span>
            </span>
          </Fragment>
        }
      ></SectionTldr>
      <SectionClientLogos></SectionClientLogos>
      <SectionHeader
        text1={
          <Fragment>
            <span className="components-text160">Talk to me...</span>
          </Fragment>
        }
        eyebrow={
          <Fragment>
            <span className="components-text161">Chatbot</span>
          </Fragment>
        }
      ></SectionHeader>
      <Idchatbotinitial
        text={
          <Fragment>
            <span className="components-text162">Ask me anything...</span>
          </Fragment>
        }
        text1={
          <Fragment>
            <span className="components-text163">
              Get instant feedback on your designs from synthetic personas that
              represent your target market. Iterate faster and build better
              products with AI-powered user insights.
            </span>
          </Fragment>
        }
        text2={
          <Fragment>
            <span className="components-text164">
              Ask any question (relative)
            </span>
          </Fragment>
        }
        text3={
          <Fragment>
            <span className="components-text165">
              This question will be combined with the market context, persona
              details, and your design to generate realistic AI feedback.
            </span>
          </Fragment>
        }
        text4={
          <Fragment>
            <span className="components-text166">
              eg: what is your availability for work
            </span>
          </Fragment>
        }
        text5={
          <Fragment>
            <span className="components-text167">Submit</span>
          </Fragment>
        }
        text6={
          <Fragment>
            <span className="components-text168">Cancel</span>
          </Fragment>
        }
      ></Idchatbotinitial>
      <SectionSpacerCentredBlock></SectionSpacerCentredBlock>
      <SectionHeader
        text1={
          <Fragment>
            <span className="components-text169">userable.ai</span>
          </Fragment>
        }
        eyebrow={
          <Fragment>
            <span className="components-text170">Featured Project</span>
          </Fragment>
        }
      ></SectionHeader>
      <SectionFeature
        text={
          <Fragment>
            <span className="components-text171">PRODUCT DESIGNER</span>
          </Fragment>
        }
        text1={
          <Fragment>
            <span className="components-text172">
              Validate designs faster and supercharge your workflows.
            </span>
          </Fragment>
        }
        text2={
          <Fragment>
            <span className="components-text173">
              Get instant feedback on your designs from synthetic personas that
              represent your target market. Iterate faster and build better
              products with AI-powered user insights.
            </span>
          </Fragment>
        }
        text3={
          <Fragment>
            <span className="components-text174">
              <span className="components-text175">Test Anything</span>
              <br></br>
              <span className="components-text177">
                Test uploaded image or imported Figma designs
              </span>
              <br className="components-text178"></br>
              <span className="components-text179">
                Test concepts and ideas for new products or features
              </span>
            </span>
          </Fragment>
        }
        text4={
          <Fragment>
            <span className="components-text180">
              <span className="components-text181">Test Anything</span>
              <br></br>
              <span className="components-text183">
                Test uploaded image or imported Figma designs
              </span>
              <br className="components-text184"></br>
              <span className="components-text185">
                Test concepts and ideas for new products or features
              </span>
            </span>
          </Fragment>
        }
        text5={
          <Fragment>
            <span className="components-text186">Submit</span>
          </Fragment>
        }
        text6={
          <Fragment>
            <span className="components-text187">Cancel</span>
          </Fragment>
        }
      ></SectionFeature>
      <FiftyFiftySpacer></FiftyFiftySpacer>
      <SectionHeader
        text1={
          <Fragment>
            <span className="components-text188">userable.ai</span>
          </Fragment>
        }
        eyebrow={
          <Fragment>
            <span className="components-text189">Featured Project</span>
          </Fragment>
        }
      ></SectionHeader>
      <SectionTextleftImgright
        text={
          <Fragment>
            <span className="components-text190">PRODUCT DESIGNER</span>
          </Fragment>
        }
        text1={
          <Fragment>
            <span className="components-text191">
              Validate designs faster and supercharge your workflows.
            </span>
          </Fragment>
        }
        text2={
          <Fragment>
            <span className="components-text192">
              Get instant feedback on your designs from synthetic personas that
              represent your target market. Iterate faster and build better
              products with AI-powered user insights.
            </span>
          </Fragment>
        }
        text3={
          <Fragment>
            <span className="components-text193">About this link</span>
          </Fragment>
        }
      ></SectionTextleftImgright>
      <FiftyFiftySpacer></FiftyFiftySpacer>
      <div className="components-section-fifty-fifty">
        <div className="components-inner-container">
          <div className="components-container-left">
            <span className="components-text194">PRODUCT DESIGNER</span>
            <span className="components-text195">Overview in Brief</span>
            <span className="components-text196">
              Get instant feedback on your designs from synthetic personas that
              represent your target market. Iterate faster and build better
              products with AI-powered user insights.
            </span>
            <div className="components-frame104">
              <div className="components-frame78">
                <span className="components-text197">More About</span>
              </div>
            </div>
          </div>
          <div className="components-container-right">
            <QuadStats
              text={
                <Fragment>
                  <span className="components-text198">25+</span>
                </Fragment>
              }
              text1={
                <Fragment>
                  <span className="components-text199">
                    Years designing digital products
                  </span>
                </Fragment>
              }
              text2={
                <Fragment>
                  <span className="components-text200">3+</span>
                </Fragment>
              }
              text3={
                <Fragment>
                  <span className="components-text201">
                    Years designing digital products
                  </span>
                </Fragment>
              }
              text4={
                <Fragment>
                  <span className="components-text202">10+</span>
                </Fragment>
              }
              text5={
                <Fragment>
                  <span className="components-text203">
                    Years designing digital products
                  </span>
                </Fragment>
              }
              text6={
                <Fragment>
                  <span className="components-text204">18+</span>
                </Fragment>
              }
              text7={
                <Fragment>
                  <span className="components-text205">
                    Years designing digital products
                  </span>
                </Fragment>
              }
            ></QuadStats>
          </div>
        </div>
      </div>
      <FiftyFiftySpacer></FiftyFiftySpacer>
      <SectionTextleftImgright1
        text={
          <Fragment>
            <span className="components-text206">PRODUCT DESIGNER</span>
          </Fragment>
        }
        text1={
          <Fragment>
            <span className="components-text207">
              Validate designs faster and supercharge your workflows.
            </span>
          </Fragment>
        }
        text2={
          <Fragment>
            <span className="components-text208">
              Get instant feedback on your designs from synthetic personas that
              represent your target market. Iterate faster and build better
              products with AI-powered user insights.
            </span>
          </Fragment>
        }
        text3={
          <Fragment>
            <span className="components-text209">About this link</span>
          </Fragment>
        }
      ></SectionTextleftImgright1>
      <div className="components-container11 thq-section-padding">
        <div className="components-container12 thq-section-padding">
          <div className="components-container13"></div>
          <div className="components-container14"></div>
          <div className="components-container15"></div>
        </div>
      </div>
      <div className="components-container16 thq-section-padding">
        <div className="components-container17 thq-section-padding">
          <div className="components-container18"></div>
          <div className="components-container19"></div>
          <div className="components-container20"></div>
        </div>
      </div>
      <div className="components-container21 thq-section-padding">
        <div className="components-container22 thq-section-padding">
          <div className="components-container23"></div>
          <div className="components-container24"></div>
          <div className="components-container25"></div>
        </div>
      </div>
      <div className="components-container26 thq-section-padding">
        <div className="components-container27 thq-section-padding">
          <div className="components-container28"></div>
          <div className="components-container29"></div>
          <div className="components-container30"></div>
        </div>
      </div>
      <div className="components-container31 thq-section-padding">
        <div className="components-container32 thq-section-padding">
          <div className="components-container33"></div>
          <div className="components-container34"></div>
        </div>
      </div>
      <div className="components-classsection-i-dfootersection">
        <div className="components-classfooterinnerdark">
          <div className="components-classfooterblock1">
            <span className="components-text210">footer</span>
          </div>
          <div className="components-classfooterblock2">
            <span className="components-text211">
              <span className="components-text212">Figma Plugin</span>
              <br></br>
              <span>
                Works directly with Figma via the plugin.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </span>
              <br></br>
              <span>Send your figma frames directly to projects.</span>
              <br></br>
            </span>
          </div>
          <div className="components-classfooterblock3">
            <div className="components-frame1171276207">
              <span className="components-text218">
                <span className="components-text219">
                  Create Re-Usable Personas
                </span>
                <br></br>
                <span>Fast and direct access to your created personas.</span>
                <br></br>
                <span>Reuse and improve on user personas across projects.</span>
                <br></br>
                <span>Get instant feedback and user information.</span>
              </span>
            </div>
            <div className="components-frame1171276206">
              <span className="components-text226">
                <span className="components-text227">
                  Create Re-Usable Personas
                </span>
                <br></br>
                <span>Fast and direct access to your created personas.</span>
                <br></br>
                <span>Reuse and improve on user personas across projects.</span>
                <br></br>
                <span>Get instant feedback and user information.</span>
              </span>
            </div>
          </div>
          <div className="components-classfooterblock4">
            <div className="components-frame1171276208">
              <span className="components-text234">
                <span className="components-text235">Test Anything</span>
                <br></br>
                <span>Test uploaded image or imported Figma designs</span>
                <br></br>
                <span>
                  Test concepts and ideas for new products or features
                </span>
              </span>
            </div>
            <div className="components-frame1171276209">
              <span className="components-text240">
                <span className="components-text241">Test Anything</span>
                <br></br>
                <span>Test uploaded image or imported Figma designs</span>
                <br></br>
                <span>
                  Test concepts and ideas for new products or features
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="components-chatbot-container">
        <ChatBot
          text={
            <Fragment>
              <span className="components-text246">
                Ask any question (relative)
              </span>
            </Fragment>
          }
          text1={
            <Fragment>
              <span className="components-text247">
                This question will be combined with the market context, persona
                details, and your design to generate realistic AI feedback.
              </span>
            </Fragment>
          }
          text2={
            <Fragment>
              <span className="components-text248">
                eg: what is your availability for work
              </span>
            </Fragment>
          }
          text3={
            <Fragment>
              <span className="components-text249">Virtual Tony</span>
            </Fragment>
          }
          text4={
            <Fragment>
              <span className="components-text250">Contact</span>
            </Fragment>
          }
          text5={
            <Fragment>
              <span className="components-text251">Close</span>
            </Fragment>
          }
          text6={
            <Fragment>
              <span className="components-text252">
                What is your availability for work?
              </span>
            </Fragment>
          }
          text7={
            <Fragment>
              <span className="components-text253">
                My current role has a one month notice period, subject to
                contract. Throw in a helicopter though and I&apos;ll leave at
                lunchtime.
              </span>
            </Fragment>
          }
          rootClassName="chat-botroot-class-name"
        ></ChatBot>
      </div>
    </div>
  )
}

export default Components
