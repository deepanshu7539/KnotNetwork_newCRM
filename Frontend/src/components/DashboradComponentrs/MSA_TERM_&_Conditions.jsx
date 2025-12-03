import React from "react";

function MSATermsAndConditions() {
  return (
    <div
      className="min-h-screen bg-gray-50"
      style={{
        fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace",
        letterSpacing: "-0.02em",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white shadow-lg border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-4 sm:px-6 py-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">Terms and Conditions</p>
              </div>
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-3 sm:p-4">
            <div className="prose prose-gray max-w-none">
              <div className="bg-blue-50 border-l-4 border-blue-400 p-3 mb-4">
                <p className="text-sm text-blue-800 font-medium leading-relaxed">
                  This Wholesale Master Services Agreement (&quot;Agreement&quot;) is between Knot Networks LLC. DBA Knot Networks (&quot;Knot&quot;), with its principal place of business and contact details shown below, and your company (&quot;Customer&quot;) with its principal place of business and contact details also shown below. Knot and Customer shall be referred to herein individually as a &quot;Party&quot; and together as the &quot;Parties&quot;.
                </p>
              </div>

              {/* KNOT Information */}
              <div className="bg-gray-50 rounded-lg p-3 sm:p-4 mb-4">
                <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 flex items-center">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  KNOT INFORMATION
                </h3>
                <div className="text-gray-800 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm">
                  <div className="space-y-1">
                    <p><span className="font-medium text-gray-700">KNOT:</span> Knot Networks LLC</p>
                    <p><span className="font-medium text-gray-700">Registered:</span> Delaware USA</p>
                    <p><span className="font-medium text-gray-700">Company Type:</span> LLC</p>
                    <p><span className="font-medium text-gray-700">Address 1:</span> 18585 Coastal Highway Unit 10</p>
                    <p><span className="font-medium text-gray-700">Address 2:</span> Suite 333</p>
                  </div>
                  <div className="space-y-1">
                    <p><span className="font-medium text-gray-700">City State Zip:</span> Rehoboth Beach, Delaware 19971</p>
                    <p><span className="font-medium text-gray-700">Country:</span> USA</p>
                    <p><span className="font-medium text-gray-700">Phone Number:</span> 1-833-421-3412</p>
                    <p><span className="font-medium text-gray-700">Email:</span> help@knotnetworks.com</p>
                  </div>
                </div>
              </div>

              {/* Whereas Section */}
              <div className="bg-green-50 border-l-4 border-green-400 p-3 mb-4">
                <p className="text-sm text-green-800 leading-relaxed">
                  <span className="font-semibold">Whereas,</span> Knot supplies wholesale long distance voice termination, origination carrier telecommunications services as detailed in the Schedules (&quot;Services&quot;) and Customer desires to utilise said KNOT Services;
                </p>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-400 p-3 mb-4">
                <p className="text-sm text-blue-800 leading-relaxed">
                  <span className="font-semibold">Now, therefore,</span> in consideration of the mutual promises and covenants herein contained, the Parties hereby mutually agree as follows:
                </p>
              </div>

              {/* Terms Sections */}
              <div className="space-y-3 sm:space-y-4">
                {[
                  {
                    number: "1",
                    title: "BEGINNING OF SERVICE",
                    content: "Beginning as soon as is reasonably practicable after the signing of this Agreement, KNOT will begin providing the Services to Customer on the terms and conditions set forth here and in the attached Schedules and Rate Plans, which are part of this Agreement for all purposes. If a conflict exists between the general terms of this Agreement and the specific terms of the Schedules or Rate Plans, the specific terms of the Schedules and Rate Plans or any updates thereto will prevail."
                  },
                  {
                    number: "2",
                    title: "SECURITY AND CREDIT TERMS",
                    content: "Customer's initial credit limit, deposit, billing, payment and credit terms are as set forth in Schedule A attached hereto. Customer's execution of this Agreement signifies Customer's acceptance of Knot's credit procedures and policies."
                  },
                  {
                    number: "3",
                    title: "TERM AND TERMINATION",
                    content: "The Parties' obligations under this Agreement begin on the Start Date. This Agreement shall remain in effect for a period of one (1) year unless otherwise terminated in accordance herewith. This Agreement shall be automatically renewed thereafter for successive periods of one (1) year or as otherwise agreed in writing by the Parties. This Agreement may be terminated by either Party at any time for any reason, upon thirty (30) days written or emailed notice, although Customer will remain obligated to pay for all Services rendered by Knot."
                  },
                  {
                    number: "4",
                    title: "CDR, USAGE INVOICES AND FEE INVOICES",
                    content: "Usage Invoices for terminating and originating voice and Fee Invoices for non-recurring charges (&quot;NRCs&quot;) and/or monthly recurring charges (&quot;MRCs&quot;) shall be emailed to customer and paid as detailed in Schedule A. Knot shall use best efforts to place Customer's Call Report (&quot;CDR&quot;) on a secure FTP site daily, and will provide Customer with a Usage Summary as part of the Customer's Usage Invoice. All chargeable voice calls shall begin when Knot receives hardware or software answer supervision from its equipment or that of its suppliers. Knot shall provide Customer's Fee Summary for the period with each Fee invoice. Charges for Fees are calculated on a calendar month basis at the rates specified in the Exhibits. MRCs are billed in advance, so the September 1 invoice is for use of that service during the month of September. MRCs are pro-rated on connection, but are not pro-rated on disconnection. Thus, if Customer adds a service on September 15 and disconnects it on October 20, Customer will pay half of the MRC for September, but the full MRC for October, both billed on the October 1 Fee Invoice."
                  },
                  {
                    number: "5",
                    title: "BILLING ADJUSTMENTS",
                    content: "The Parties agree that time is of the essence for payment of all invoices in full and to exercise all reasonable efforts to resolve billing disputes within the time frame established herein. In the event of an invoice dispute, customer shall pay all undisputed amounts by the invoice due date. Customer may withhold payment on any disputed amounts, so long as amount withheld is not more than 20% of the total invoiced amount. Customer shall have thirty (30) calendar days from the date the invoice is received to present any billing dispute. Failure to contest a charge within thirty (30) calendar days after Customer's receipt of the corresponding invoice shall create an irrefutable presumption that the charge is correct and therefore due and owing from Customer. Any such dispute shall include detailed documentation to establish the basis for any dispute. Documentation to be provided shall include, without limitation, the date, time, the country, the dial code or NPA-NXX, number of minutes and/or rate that is subject to dispute and must include CDRs to be provided by the Customer in a form acceptable to Knot. All billing disputes and documentation must be sent to: billing@knotnetworks.com. Upon actual receipt of the supporting documentation, Knot shall have thirty (30) calendar days to respond to Customer. Any resolution made by Knot in favour of customer will be credited to Customer's account. If the resolution is in favour of the Knot, the previously disputed amount shall be paid by Customer within (3) calendar days of Knot's written notification to the Customer. To the extent a billing dispute is rejected or not resolved by Knot within thirty (30) calendar days after actual receipt of the supporting documentation, then Customer may commence arbitration in accordance with this Agreement. The prevailing party in such arbitration shall be entitled to payment of reasonable attorney fees and costs incurred by the prevailing Party. All undisputed charges for Services are unpaid by Customer by the invoice due date will be subject to two percent (2%) monthly interest, or the maximum rate allowable by applicable law, whichever is less, from the due date of the invoice."
                  },
                  {
                    number: "6",
                    title: "911 EMERGENCY CALLING",
                    content: "911 Emergency Calling is NOT supported under this Agreement, and Customer specifically acknowledges that Knot has no responsibility to connect any 911 calls to the appropriate PSAP (Public Safety Answering Point). The only exception to this is if a separate written agreement covering 911 Emergency Calling has been signed by both parties."
                  },
                  {
                    number: "7",
                    title: "SUSPENSION",
                    content: "This Agreement may be suspended by Knot without notice in accordance with the credit limit, deposit, billing, payment and credit terms as set forth in Schedule A attached hereto. Knot shall further have the right to limit, suspend or terminate Services in the event that, in Knot's reasonable determination, Customer's use is materially adversely affecting Knot's facilities or its ability to provide service to other Customers, or if the Customer's use of the Services is deemed to be for any unlawful, unauthorised or fraudulent purpose. In the event of any termination of this Agreement, Customer shall pay to Knot, immediately upon receipt of invoice therefore, any amounts owed to Knot."
                  },
                  {
                    number: "8",
                    title: "QUALITY STANDARDS",
                    content: "Service is provided in accordance with generally accepted industry standards. Customer may terminate this Agreement and have any unused amount in its Credit Balance returned promptly upon five (5) days written notice if Services provided by Knot do not conform to technical and quality standards generally acceptable in the telecommunications industry for digital voice service. Neither Party is liable to the other Party for any loss or damages sustained by reason of any failure or interruption of the Service whether this loss or damage arises because of a breakdown of equipment or because of any other reason."
                  },
                  {
                    number: "9",
                    title: "RESPONSIBILITIES OF THE PARTIES",
                    content: "Customer is solely responsible for collecting charges from its customers for services it offers utilising Knot. Customer is solely responsible for selection, implementation and maintenance of security features for protection against unauthorised calling, and Knot shall have no liability therefore. Customer shall indemnify and hold Knot harmless from all costs, expenses, claims or actions arising from fraudulent call of any nature carried by means of the Services. Customer shall not be excused from paying Knot for Services provided to Customer or any portion thereof on the basis that fraudulent calls comprised a corresponding portion of the Services. In the event Knot discovers fraudulent calls being made, nothing contained herein shall prohibit Knot from taking immediate action, without notice to Customer that is reasonably necessary to prevent such calls from taking place. Notwithstanding, it is understood that Knot is under no obligation to investigate the authenticity of calls charged to Customer's account and shall not be liable for any fraudulent calls processed by Knot and billed to Customer's account. Customer represents that they are aware of the Do Not Call (\"DNC\") laws and agrees that any Services purchased from Knot will be in compliance with those laws. Customer is aware that Knot offers TeleBlock service which checks all calls with the appropriate DNC lists, and that TeleBlock service has a specific charge and involves a separate TeleBlock contract. Some information regarding DNC in the U.S. is at www.ftc.gov/opa/2008/04/dncfyi.shtm; in the UK is at www.tpsonline.org.uk/tps, and in Canada is at https://lnnte-dncl.gc.ca/en. This information is not all-inclusive, and it is the responsibility of the Customer to comply with all applicable laws. Customer agrees that its response shall indicate if it in the call path as the Originating Provider of the calls (i.e., the Partner received the call from the Partner's End User) or (ii) a Transit Provider (i.e., the Partner received the call from another voice provider). The response shall also identify the source of the call. The Partner agrees to share this information without requiring a subpoena or other formal demand or request."
                  },
                  {
                    number: "10",
                    title: "INTERCONNECTION",
                    content: "Interconnection between Knot and Customer will be through public or private Internet connection, via SIP protocol. Knot will accept termination traffic from and deliver origination traffic to IP Addresses and/or Internet domains (\"Addresses\") provided by Customer. If no traffic has come from or been delivered to a registered Address of Customer, then Knot may disconnect that Address from Customer's account without notice. Customer has sole responsibility for the installation, testing, operation of and costs associated with their facilities, services and equipment. Untimely installation or non-operation of Customer's facilities will not relieve Customer of its obligations under this Agreement, including any payment owed to Knot."
                  },
                  {
                    number: "11",
                    title: "UNIVERSAL SERVICE FUND (USF)",
                    content: "At the time this Agreement is signed, Customer will provide Knot with a signed Certificate of Exemption from Federal Universal Service Fund Surcharge (Schedule B), if Customer is so exempt. Customer is then responsible for the collection and payment of FUSF to the relevant governmental authorities. Customer acknowledges and understands that all charges in the Schedules are exclusive of any applicable federal, state or local USF charges. Unless Customer provides Knot with a properly executed Certificate of Exemption, it will be charged and will pay such USF Charges in addition to all other charges provided for herein. The fact that Customer may be located outside the United States does not relieve Knot from liability to ensure that Customer's traffic has USF assessed."
                  },
                  {
                    number: "12",
                    title: "TAXES",
                    content: "At the time this Agreement is signed, Customer will provide Knot with a signed Certificate of Exemption for all foreign, federal, state, county and local taxes and fees, if any. Customer is responsible for the collection and payment of all of its own applicable taxes and fees to the relevant governmental authorities. Customer acknowledges and understands that Knot computes all charges herein exclusive of any applicable federal, state or local use, excise, gross receipts, sales and privilege taxes, duties, fees or similar liabilities (\"Additional Charges\"). Unless Customer provides Knot with a properly executed Certificate of Exemption for all foreign, federal, state, country, and local taxes and fees (if any), it shall pay such Additional Charges in addition to all other charges provided for herein."
                  },
                  {
                    number: "13",
                    title: "WAIVER OF LIABILITY",
                    content: "OTHER THAN FOR GROSS NEGLIGENCE AND WILFUL MISCONDUCT, NEITHER PARTY IS LIABLE TO THE OTHER PARTY OR ANY OF ITS CUSTOMERS, AFFILIATES, PARTNERS OR ANY OTHER PERSON, FIRM OR ENTITY FOR DIRECT, INDIRECT, CONSEQUENTIAL, SPECIAL, INCIDENTAL, ACTUAL OR PUNITIVE DAMAGES, OR FOR ANY LOST PROFITS OF ANY KIND OR NATURE WHATSOEVER, EVEN IF FORESEEABLE, ARISING OUT OF ANY MISTAKE, ACCIDENT, ERROR, OMISSION, INTERRUPTION, OR DEFECT IN TRANSMISSION, OR DELAY ARISING OUT OF OR RELATING TO THE SERVICES OR THE OBLIGATIONS OF EACH PARTY PURSUANT TO THIS AGREEMENT AND ANY EXHIBITS OR SCHEDULES TO IT INCLUDING, WITHOUT LIMITATION, ANY FAILURE TO PROVIDE TIMELY INFORMATION, ACCURATELY PROVISION, OR INSTALL ANY PORTION OF THE SERVICES, OR CONDITIONS WHICH MAY RESULT FROM ACTIONS OF REGULATORY OR JUDICIAL AUTHORITIES."
                  },
                  {
                    number: "14",
                    title: "NO WARRANTIES",
                    content: "NEITHER PARTY MAKES ANY WARRANTY WHETHER EXPRESS, IMPLIED OR STATUTORY, AS TO THE DESCRIPTION, QUALITY, MERCHANTABILITY, COMPLETENESS OR FITNESS FOR ANY PURPOSE IN CONNECTION WITH ITS NETWORK OR OF THE SERVICE OR LOCAL ACCESS OR AS TO ANY OTHER MATTER, ALL OF WHICH WARRANTIES BY EITHER PARTY ARE BY THIS AGREEMENT EXCLUDED AND DISCLAIMED. EACH PARTY'S SOLE AND EXCLUSIVE REMEDY IS ITS OBLIGATION TO GIVE A CREDIT OR REFUND, AT ITS SOLE DISCRETION, BASED ON THE ORIGINAL CHARGE FOR THE SERVICES."
                  },
                  {
                    number: "15",
                    title: "REGULATIONS",
                    content: "This Agreement is made expressly subject to all present and future valid orders and regulations of any regulatory body having jurisdiction of the subject matter of this Agreement and to the laws of the United States of America, any of its states, or any foreign governmental agency having jurisdiction. Customer agrees to comply with its rural call completion obligations as detailed in 47 C.F.R. § 64.2101, et seq., If any terms of this Agreement are found in conflict with any law, this Agreement is deemed modified to the extent necessary to make it comply with the law in such a way as is consistent with the intent and purpose of this Agreement."
                  },
                  {
                    number: "16",
                    title: "NO AGENCY",
                    content: "Neither Party is authorised to act as an partner for, nor legal representative of, the other Party. Neither Party has the authority to assume or create any obligation on behalf of or binding on the other Party."
                  },
                  {
                    number: "17",
                    title: "FORCE MAJEURE",
                    content: "If either Party's performance under this Agreement is restricted or interfered with, in whole or part, by causes beyond its reasonable control, including but not limited to, acts of God, fire, explosion, vandalism, cable cut, utility Customer's curtailments, power failures, storm or other similar occurrence, any law, order, regulation, tariffs or rates which make it impossible or impractical for it or its service providers to provide the Services at the current rates, request of the United States government, or of any agency, court, or other instrumentality or civil or military authority, or by national emergency, insurrection, riot, war, strike, lockout or work stoppage or other labor difficulties, supplier failure or shortage or breach or delay, then it is excused from its performance on a day-to-day basis to the extent of this restriction or interference. The obligation to provide Services is subject to and contingent on the continuation of the Parties' agreements with its underlying service providers to provide Services described on the Schedules attached at the current rates and on the same conditions under which the service providers are currently providing or offering to provide the services. Any changes in or termination to those agreements will relieve the effected Party of its obligations and all liability with regard to said Services under this Agreement."
                  },
                  {
                    number: "18",
                    title: "TRADE NAMES AND TRADEMARKS",
                    content: "All trade names, trademarks and service marks owned or employed by Knot or any subsidiary or affiliate of Knot used or employed in Knot business operations, shall remain the sole and exclusive property of Knot or such subsidiary or affiliate, and such trade names, trademarks and service marks shall not be used by Customer without the prior written consent of Knot, or such subsidiary or Affiliate. Customer shall immediately discontinue any use of such marks and names upon termination hereof."
                  },
                  {
                    number: "19",
                    title: "NO WAIVER",
                    content: "The failure of either Party to enforce or insist upon compliance with any of the terms of this Agreement or the waiver of any terms in this Agreement does not constitute a general waiver or relinquishment of any other terms of this Agreement."
                  },
                  {
                    number: "20",
                    title: "BINDING EFFECT",
                    content: "This Agreement shall be binding upon and shall operate to the benefit of the Parties, and their respective legal heirs, successors and/or permitted assigns. Neither party may assign this Agreement without the consent of the other Party which shall not be unreasonably withheld; provided, however, that Knot may assign this Agreement without such consent to any of its Affiliates or to any entity acquiring a control interest in Knot or substantially all of its assets; and provided further that it shall not be deemed unreasonable for Knot to withhold its consent to an assignment by Partner to any entity which is not at least as creditworthy as Partner. No Assignment will release either Party of its obligations under this Agreement."
                  },
                  {
                    number: "21",
                    title: "AMENDMENT",
                    content: "This Agreement and/or the Schedules may not be amended except by an instrument in writing, signed by both Parties, except in the case of rate or fee change notifications which do not require Customer's signature to be effective. Knot reserves the right to change and/or amend the outbound or inbound rates via email to the Customer as set forth in the Schedules. In the event of any dispute about the rates set forth in the Schedules or Amendments thereto, the rates quoted on the most recently dated Amendment shall prevail."
                  },
                  {
                    number: "22",
                    title: "NO THIRD PARTY BENEFICIARIES",
                    content: "This Agreement is entered into solely for the benefit of Customer and Knot. There are no intended third party beneficiaries, including Customer's customers and end-users."
                  },
                  {
                    number: "23",
                    title: "ENTIRE AGREEMENT",
                    content: "This Agreement supersedes and merges all prior agreements, promises, understandings, statements, representations, warranties and covenants and all inducements to the making of this Agreement relied on by either Party to this Agreement, whether written or oral, and embodies the Parties' complete and entire agreement with respect to the subject matter of this Agreement. No statement or agreement, oral or written, made before the signing of this Agreement will vary or modify the written terms of this Agreement."
                  },
                  {
                    number: "24",
                    title: "SEVERABILITY",
                    content: "If any terms of this Agreement are determined to be illegal, unenforceable, or invalid in whole or in part for any reason, the terms are stricken and will not affect the legality, enforceability, or validity of the remainder of this Agreement. If any terms of this Agreement are stricken as a result of this Section, then the stricken provision is replaced, to the extent possible, with legal, enforceable, and valid terms that are as similar in tenor to the stricken provision as is legally possible. All headings and titles contained in this Agreement are used solely to organise the contents of this Agreement and will not be used to affect the interpretation of the contents of this document."
                  },
                  {
                    number: "25",
                    title: "CONFIDENTIALITY",
                    content: "For the entire term of this Agreement, and for a period of three (3) years after its termination, each Party shall maintain the confidentiality of all information or data of any nature provided to it by the other Party that contains a conspicuous marking identifying it as \"Confidential\" or \"Proprietary,\" or which should otherwise be reasonably understood to be confidential or proprietary by the nature of the material (the \"Information\"). The Parties agree that Customer's End User lists and End User data shall be Information. Each Party shall use the same efforts (but in no case less than reasonable efforts) to protect Information it receives from the other Party as it accords to its own confidential and proprietary information. The above requirements shall not apply to Information that: (i) is already in the possession of the receiving Party through no breach of an obligation of confidentiality to the disclosing Party, or any third party; (ii) is already publicly available through no breach of this paragraph; or (iii) has been previously and independently developed by the receiving Party. This Agreement shall not prevent any disclosure of Information pursuant to applicable law or regulation, provided that prior to making such disclosure, the receiving Party shall use reasonable efforts to notify the disclosing Party of the required disclosure."
                  },
                  {
                    number: "26",
                    title: "REPRESENTATION OF AUTHORITY AND INTENT",
                    content: "Each Party represents and warrants to the other that the signing and delivery of this Agreement and the performance of the Party's obligations under this Agreement have been duly authorised and that the Agreement is a valid and legal agreement that is binding on the Parties and enforceable in accordance with its terms. The Parties will, at their own costs and expense, execute and deliver any other documents and instruments and will take any other actions as may be reasonably required or appropriate to carry out the intent and purposes of this Agreement."
                  },
                  {
                    number: "27",
                    title: "INDEMNIFICATION",
                    content: "Customer hereby agrees to indemnify, defend, and hold harmless the Knot and its respective stockholders, directors, officers, employees, partners, members, managers, partners, representatives, predecessors, successors, and permitted assigns from and against all third-party claims, lawsuits, actions, demands, penalties, fines, sanctions, damages, losses, costs, expenses, and attorneys' fees arising out of or relating to: (i) The Services provided to or otherwise received by Customer; or (ii) the wrongful acts or omissions or the breach of any term or condition of this Agreement by Customer or its authorised partners, customers or representatives."
                  },
                  {
                    number: "28",
                    title: "GOVERNING LAW AND ADJUDICATION OF DISPUTES",
                    content: "This Agreement will be governed by and construed in accordance with the laws of the State of California. The Parties hereby stipulate to exclusive jurisdiction and venue in San Diego County, California, USA. Each party agrees to submit any and all disputes concerning this Agreement, if not resolved between the parties, to binding arbitration by one (1) neutral, independent and impartial arbitrator in accordance with the Commercial Rules of the American Arbitration Association (\"AAA\"); provided, however, the arbitrator may not vary, modify or disregard any of the provisions contained in this Agreement. Any controversy over whether an issue is arbitrable shall be determined by the arbitrator. The arbitrator's decision shall follow the plain meaning of this Agreement and the governing law as set forth above. The decision and any award resulting from such arbitration shall be final and binding. The arbitrator is not empowered to award damages in excess of compensatory damages and each party hereby irrevocably waives any right to recover such damages with respect to any dispute resolved by arbitration. Both parties shall equally share the fees of the arbitrator. The arbitrator may award attorney's fees to the prevailing party as determined by the arbitrator. The award may be confirmed and enforced in any court of competent jurisdiction. All post-award proceedings shall be governed by the USA. Any other suit or action brought with regard to any dispute arising hereunder (including for avoidance of doubt in instances, if any, in which this arbitration clause is held to be invalid or inapplicable), shall be brought in state or federal court sitting in San Diego, California, and each Party expressly waives any objection to jurisdiction or venue therein. Any and all disputes submitted to mandatory arbitration hereunder shall be so submitted within six (6) months from the date the dispute first arose or shall be forever barred."
                  },
                  {
                    number: "29",
                    title: "COUNTERPARTS",
                    content: "This Agreement may be signed in several counterparts, each of which constitutes an original, but all of which will constitute one instrument."
                  },
                  {
                    number: "30",
                    title: "NOTICES",
                    content: "Unless otherwise specifically provided herein, any notice required by this Agreement is effective and deemed delivered three (3) business days after posting with the United States Postal Service when mailed by certified mail, return receipt requested, properly addressed and with the correct postage, or one (1) business day after pick up by the courier service when sent by overnight courier, properly addressed, or immediately when sent via facsimile or electronic mail. Notices will be sent to the addresses set forth on page 1, unless either Party notifies the other of an address/number change in writing."
                  }
                ].map((term, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-3 sm:p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start">
                      <div className="w-6 h-6 sm:w-7 sm:h-7 bg-blue-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                        <span className="text-blue-600 font-bold text-xs sm:text-sm">{term.number}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm sm:text-base font-semibold text-gray-800 mb-2 leading-tight">{term.title}</h3>
                        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed break-words">{term.content}</p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Schedule C Section */}
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg p-3 sm:p-4 mt-6">
                  <h2 className="text-base sm:text-lg font-bold text-gray-800 mb-3 flex items-center">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    SCHEDULE C - VOICE SERVICES DETAILS
                  </h2>
                  
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <h3 className="font-semibold text-gray-800 mb-2 text-sm">1. SERVICE DESCRIPTION</h3>
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                        Knot offers call termination service for calls originating from Customer's interconnection and terminating to the destinations specified in Customer's Termination Rate Plan, call origination services (both Toll-Free and DID Origination) for calls originating from the destinations specified in Customer's Origination Rate Plans and terminating to Customer's interconnection. Customer Rate Plans may be revised from time-to-time upon prior written notice from Knot to Customer, as per this Agreement.
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <h3 className="font-semibold text-gray-800 mb-2 text-sm">2. BILLING INCREMENTS & ROUNDING</h3>
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                        Billing Increments vary by Service and by destination or origination and are listed in the Rate Plan. All per-minute voice rates are rounded up to the fourth decimal place of a call charge. For example, a call charge of $.22341 will be rounded up to $.2235.
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <h3 className="font-semibold text-gray-800 mb-2 text-sm">3. LOCATION ROUTING NUMBER BILLING (Applies to U.S. Termination and Toll-Free Origination Traffic on NPA-NXX-based Rate Plans Only).</h3>
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                        . Knot may rate and bill its Services in the U.S. and Canada based on Location Routing Number (“LRN”) for any Telephone Numbers that have been ported. If LRN is not available, Knot will rate and bill its Services based on the respective call’s Dialed Number for termination services and Originating ANI for origination services. Customer acknowledges that invoices cannot be short paid or disputed on the sole basis of LRN rating or billing.
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <h3 className="font-semibold text-gray-800 mb-2 text-sm">4. SHORT CALLS.</h3>
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                        If the Customer is on a Short Call of 10% or more of Customer’s traffic is 6 seconds or less in duration for any billing period, Knot reserves the right to move Customer to a Rate Plan that bills in 60 Seconds for those particular calls.
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <h3 className="font-semibold text-gray-800 mb-2 text-sm">5. INDETERMINATE JURISDICTION CALLS (Applies to U.S. Termination and Toll-Free Origination Traffic on NPA-NXX based Rate Plans Only).</h3>
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                        For the purpose of determining a call’s jurisdiction (interstate vs. intrastate), Knot will evaluate the originating and terminating information present in the call stream, including calling party number and originating or terminating ANI. Customer warrants that they will not delete or modify in any way the call stream data. If calls presented to Knot are without valid 10-digit originating ANI as set forth in the LERG at the time of the call, Knot will treat the call as being of “Indeterminate Jurisdiction,” and rate and bill such calls at the then-current intrastate Rates in effect at the time of the call.
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <h3 className="font-semibold text-gray-800 mb-2 text-sm">6. INTERNATIONAL ORIGINATION CALLS (Applies to U.S. Termination Traffic on NPA-NXX based Rate Plans Only).</h3>
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                        . Calls with international originating ANI, i.e., telephone number outside of the U.S. 50 States, shall be rated and billed at the then-current interstate Rates in effect at the time of the call only if such traffic adheres to the standards of globalised E.164 strings for all fields including, but not limited to, the URI, FROM, TO, Contact, and Remote-Party ID fields. Otherwise such traffic will be rated as intrastate.
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <h3 className="font-semibold text-gray-800 mb-2 text-sm">7. CERTIFICATION OF ENHANCED TRAFFIC.</h3>
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                        For the purposes of this Agreement, “Enhanced” will mean voice traffic that Customer represents and warrants it utilises TCP/IP as a transmission protocol from an end user’s originating equipment to a TCP/IP gateway in Customer’s network, and constitutes “Information Services” and “Enhanced Services” according to regulations of the Federal Communications Commission or other applicable law.
                      </p>
                    </div>

                    <div className="bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg p-3 sm:p-4 mt-6">
                      <h2 className="text-base sm:text-lg font-bold text-gray-800 mb-3 flex items-center">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        SCHEDULE D - VOICE SERVICES RATES
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-6">
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border border-gray-200">
                            <h3 className="font-semibold text-gray-800 mb-2">1. CONSULTING SERVICES.</h3>
                            <p className="text-gray-600 text-sm">A consulting fee of $125 per hour, rounded up in half-hour increments, will apply to any consultation or help provided by Knot personnel to initially configure Customer equipment or debugging problems that are not caused by Knot after interconnection has been completed.</p>
                          </div>
                          <div className="bg-white rounded-lg p-4 border border-gray-200">
                            <h3 className="font-semibold text-gray-800 mb-2">2. VOICE SERVICES.</h3>
                            <p className="text-gray-600 text-sm">Customer’s Voice Termination and Origination Rate Plans listed above are incorporated here by reference, as amended or changed per this Agreement.</p>
                          </div>
                          <div className="bg-white rounded-lg p-4 border border-gray-200">
                            <h3 className="font-semibold text-gray-800 mb-2">3. NEWLY ASSIGNED PHONE NUMBERS.</h3>
                            <p className="text-gray-600 text-sm">Customer understands that any new DID or Tollfree numbers assigned by Knot are not valid and do not become effective until after installation is complete and the numbers have been tested and accepted by Customer. Customer takes full responsibility and any and all liability for cost or damages for any and all publication of a newly assigned Knot telephone number, including but not limited to: Letterhead, Business Cards, Print/Radio/Television/Online/Yellow Pages, Email Broadcast, Website Listing, or any other directories, in the event that the number reserved is not available at the time of installation.</p>
                          </div>
                          <div className="bg-white rounded-lg p-4 border border-gray-200">
                            <h3 className="font-semibold text-gray-800 mb-2">4. MINIMUM CONTRACT TIME FOR NEWLY ASSIGNED OR PORTED NUMBERS.</h3>
                            <p className="text-gray-600 text-sm">Customer agrees to pay for any newly assigned or ported DID or Toll-free numbers for a minimum of 6 months.</p>
                          </div>
                        </div>
                  </div>
                </div>

                    <div className="rounded-lg p-3">
                      <p className="text-xs sm:text-sm text-red-800 leading-relaxed">
                        <span className="font-semibold">*NOTE:</span> NRC means Non-Recurring Charge & MRC means Monthly Recurring Charge.
                      </p>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-4 sm:px-6 py-3 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-gray-500 space-y-2 sm:space-y-0">
            <div className="flex items-center">
              <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Legally Binding Document
            </div>
            <div className="text-center sm:text-right">Knot Networks LLC - Master Services Agreement</div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}

export default MSATermsAndConditions;