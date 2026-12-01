// app/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle, MapPin, MoveVertical, DoorOpen, Ruler, Car } from 'lucide-react';
import { services } from '@/data/services';
import { toSlug } from '@/data/locations';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { FAQ } from '@/components/FAQ';
import { FAQSchema } from '@/components/FAQSchema';
import { LeadFormModal } from '@/components/LeadFormModal';

const topAreas = ['Chelmsford', 'Brentwood', 'Southend-on-Sea', 'Colchester', 'Epping', 'Basildon', 'Rayleigh', 'Billericay', 'Loughton', 'Chigwell', 'Shenfield', 'Maldon'];

const inlineLink = 'text-brand-600 underline hover:text-brand-800';

const homepageFaqs = [
  {
    question: 'Do I need planning permission for driveway gates in Essex?',
    answer: 'Most driveway gates in Essex do not need planning permission. Under Class A of Part 2, Schedule 2 of the General Permitted Development Order 2015, a gate can be up to 1 metre tall next to a highway used by vehicles and up to 2 metres tall elsewhere without an application. That allowance does not apply where an Article 4 direction or a planning condition has removed it, or where the property is a listed building or within the curtilage of one. In Epping Forest district, Article 4 directions cover gates fronting Staples Road in Loughton, gates at the addresses listed in the York Hill direction in Loughton, and the named houses in the St John\'s conservation area at Buckhurst Hill. Several Essex districts, including Epping Forest, Chelmsford and Colchester, also have design guidance for sensitive areas. If the gate comes with a new vehicle crossing onto an A, B or C classified road, planning permission is needed first, and Essex Highways approval for the crossing is a separate step.',
  },
  {
    question: 'What is the 1 metre rule for driveway gates?',
    answer: 'The 1 metre rule is the permitted development height limit for a gate, fence or wall next to a highway used by vehicles. A gate in that position can be up to 1 metre tall without planning permission, and anything taller needs an application. Away from a road the limit is 2 metres. Both limits apply only where permitted development rights have not been removed by an Article 4 direction or a planning condition, and they do not apply to listed buildings.',
  },
  {
    question: 'Should driveway gates open inwards or outwards?',
    answer: 'A gate that opens onto a street should open inwards. Section 153 of the Highways Act 1980 says a gate on premises that opens onto a street must not open outwards, and the highway authority can serve notice requiring an outward-opening gate to be re-hung. Failing to comply within 8 days is an offence carrying a level 1 fine. Planning rules set no opening direction, so this requirement comes from highways law rather than from permitted development. Where a short or sloping drive leaves no room for the leaves to swing inwards, a sliding gate avoids the problem.',
  },
  {
    question: 'How far back from the road should a driveway gate be in Essex?',
    answer: 'Essex Highways allows a gate across a vehicle access providing the gate is 6 metres from the edge of the highway. The set-back means a car can pull fully off the road while the gate opens, so vehicles are not left waiting on the carriageway. On a short drive, the 6 metre set-back often decides where the gate line can go.',
  },
  {
    question: 'Do I need a dropped kerb for driveway gates in Essex?',
    answer: 'If the entrance does not already have a dropped kerb, the new vehicle crossing needs consent from Essex Highways before any work starts. Once consent is in place, the contractor books road space for the works, and that contractor must hold £10 million public liability insurance and NRSWA accreditation. On A, B and C classified roads, planning permission is needed before the highway application, and the highway approval is separate from any planning decision.',
  },
  {
    question: 'How much do driveway gates cost in Essex?',
    answer: 'There is no single price for driveway gates in Essex, because every quote depends on the gate material, the width of the opening, whether the gate swings or slides, the automation and access control, the groundwork and power supply, and any dropped kerb or highway works. A gate on a street covered by an Article 4 direction also carries the time and cost of a planning application. A written quote after a site survey is the figure to rely on, and comparing quotes side by side shows where the specifications differ.',
  },
  {
    question: 'Which type of driveway gate works best for Essex properties?',
    answer: 'The right gate depends on your driveway geometry, property style, and security priorities. Electric sliding gates are the strongest choice for short driveways, sloped approaches, and wide entrances over 4 metres, which are common on newer Essex developments and rural plots. Electric swing gates suit properties with generous swing clearance and remain the most popular choice across the county. Hardwood gates in iroko or oak work beautifully on period homes, farmhouses, and barn conversions throughout rural Essex. Steel and aluminium gates offer maximum longevity with minimal maintenance and suit modern builds from Brentwood to Colchester. A site survey is always the right starting point.',
  },
  {
    question: 'Can automation be added to my existing gates?',
    answer: 'In the majority of cases, yes. Existing swing or sliding gates can be retrofitted with an electric motor system provided the gate structure and hinges are in sound condition. The Health and Safety Executive treats a converted manual gate like any other powered gate: it falls under the Supply of Machinery (Safety) Regulations 2008 when it is first put into service, so it has to meet the same safety requirements as a new electric gate. The installer will check hinge alignment, gate weight, and pillar integrity during the assessment visit. Worn hinges and misaligned posts are common on older installations and are straightforward to address before automation is fitted.',
  },
  {
    question: 'Are electric driveway gates safe around children and pets?',
    answer: 'Electric gates installed to current standards are designed to stop and reverse when they meet an obstruction. The Health and Safety Executive says all powered gates, including site-assembled gates and converted manual gates, fall under the Supply of Machinery (Safety) Regulations 2008 when they are first put into service. The current standards, BS EN 12453:2017 and BS EN 12604:2017, replaced the 2000 and 2001 versions, and the HSE summarises their force limits as 400 N for crushing and 1400 N for impact. Safety edges on the leading face of the gate, photocell beams across the opening, and auto-reverse are the usual ways of meeting them. Health and safety law does not cover householders at home, but the HSE notes that householders may be sued if someone is hurt, so ask for the commissioning and safety test records at handover.',
  },
  {
    question: 'What happens to my electric gates during a power cut?',
    answer: 'Every properly specified automated gate system includes a manual release that allows the gate to be operated by hand when mains power is unavailable. Most modern motor units also incorporate a battery backup module that maintains full automatic operation for between 20 and 50 cycles after the power fails. For rural Essex properties where power interruptions are more frequent, your installer can specify a solar charging panel to keep the battery topped up indefinitely without relying on the mains supply at all.',
  },
  {
    question: 'What maintenance do driveway gates need?',
    answer: 'Annual servicing is the baseline for any automated gate system. A service covers motor lubrication, drive mechanism inspection, safety sensor calibration, hinge adjustment, track cleaning on sliding systems, battery backup testing, and a full structural check. Hardwood gates require re-oiling or re-staining every one to two years. Powder-coated metal gates need very little beyond an occasional wash with mild detergent. A yearly service costs far less than replacing a motor that has failed through neglect.',
  },
  {
    question: 'What should I look for when choosing a gate installer in Essex?',
    answer: 'Track record is everything. Look for an installer who specialises in driveway gates rather than a general builder who takes occasional gate work. They should carry public liability insurance of at least £2 million, offer written warranties covering both the gate structure and the automation system separately, and be able to show you completed installations similar to your project. Ask specifically about their experience with your gate type. If the job includes a new dropped kerb, Essex Highways requires the contractor working on the highway to hold £10 million public liability insurance and NRSWA accreditation.',
  },
  {
    question: 'How long does a driveway gate installation take in Essex?',
    answer: 'A standard residential installation takes between 2 and 4 working days from start to finish. Day one is groundwork: post holes, concrete foundations, and electrical conduit. Day two covers gate hanging, motor installation, and initial wiring. The final day handles commissioning, intercom setup, remote programming, and safety testing. Bespoke fabricated gates, particularly wrought iron or hardwood designs made to measure, typically require 3 to 6 weeks of lead time in the workshop before the installation date. Your installer will give you a precise programme at the site survey stage.',
  },
];

const gateRules = [
  {
    icon: <MoveVertical className="w-6 h-6" />,
    title: 'Height Limits',
    desc: 'A gate next to a highway used by vehicles can be up to 1 metre tall without planning permission. Anywhere else the limit is 2 metres, under Class A of Part 2, Schedule 2 of the General Permitted Development Order 2015.',
  },
  {
    icon: <DoorOpen className="w-6 h-6" />,
    title: 'Opening Direction',
    desc: 'Section 153 of the Highways Act 1980 says a gate opening onto a street must not open outwards. The highway authority can serve notice to re-hang it, and failing to comply within 8 days is an offence. Planning rules set no opening direction.',
  },
  {
    icon: <Ruler className="w-6 h-6" />,
    title: 'Six Metre Set-Back',
    desc: 'Essex Highways allows a gate across a vehicle access providing it sits 6 metres from the edge of the highway, so a car can pull clear of the road instead of waiting on it while the gate opens.',
  },
  {
    icon: <Car className="w-6 h-6" />,
    title: 'Dropped Kerbs and Crossings',
    desc: 'A new vehicle crossing needs Essex Highways consent before work starts, and the works have to take place within six months. On A, B and C classified roads, planning permission comes first.',
  },
];

const costFactors = [
  {
    title: 'Gate Material',
    desc: 'Hardwood, steel, aluminium and wrought iron each cost differently to make and to keep. Hardwood gates need re-oiling or re-staining every one to two years, while powder-coated metal needs little more than an occasional wash.',
  },
  {
    title: 'Gate Style and Opening Width',
    desc: 'A sliding gate needs a ground track and clear space beside the opening, while a swing gate needs room behind the gate line for the leaves to open. Wider openings mean larger leaves and heavier-duty motors.',
  },
  {
    title: 'Automation and Safety Equipment',
    desc: 'Powered gates, including manual gates converted to automation, count as machinery under the Supply of Machinery (Safety) Regulations 2008. Safety edges, photocells and a gate that meets the BS EN 12453:2017 force limits are part of the specification, not optional extras.',
  },
  {
    title: 'Groundwork and Power Supply',
    desc: 'Posts and pillars need concrete foundations, and an electric gate needs a mains supply with cable ducting run to the motor and to any intercom or keypad at the entrance.',
  },
  {
    title: 'Highway Crossing Works',
    desc: 'If the drive needs a new or widened dropped kerb, the crossing is priced alongside the gate. The work on the highway has to be carried out by a contractor with £10 million public liability insurance and NRSWA accreditation.',
  },
  {
    title: 'Access Control',
    desc: 'Remotes, keypads, proximity readers and video intercoms each add to the automation package, and the right choice depends on how many people and vehicles use the entrance every day.',
  },
];

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <FAQSchema faqs={homepageFaqs} />
      <LeadFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <Header onOpenModal={() => setIsModalOpen(true)} />
      <main className="trusted-local flex-grow">

        <Hero
          title="Driveway Gates Essex"
          subtitle="Electric, wooden and automatic gates for Essex homes, farms and rural drives, with the height limits, highway crossing rules and Epping Forest Article 4 streets that decide what can be built."
          image="/images/gates/gate-hero-wrought-iron-sunset-cobblestone.png"
          showTrust={false}
          onOpenModal={() => setIsModalOpen(true)}
        />

        {/* Intro */}
        <section className="section-padding bg-[#F8F5ED]">
          <div className="container-width">
            <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
                  Electric, Wooden and Automatic Gates for Essex Driveways
                </h2>
                <div className="space-y-5 text-gray-600 leading-relaxed">
                  <p>
                    Driveway gates in Essex range from <Link href="/services/wooden-driveway-gates/" className={inlineLink}>wooden driveway gates</Link> on period cottages and barn conversions to electric sliding gates on compact new-build drives and automatic gates at the entrance to farms and paddocks. The right gate depends on the width and slope of the drive, how close the gate line sits to the road, how the entrance is used day to day, and whether the street falls under a planning restriction.
                  </p>
                  <p>
                    Electric driveway gates in Essex are either swing gates, driven by ram arms or underground motors, or sliding gates that run across the opening on a ground track. <Link href="/services/electric-sliding-gates/" className={inlineLink}>Electric sliding gates</Link> suit short or sloping drives where there is no room for the leaves to swing, while electric swing gates suit drives with clear space behind the gate line. Many existing manual gates can also be converted, and <Link href="/services/automated-gate-systems/" className={inlineLink}>gate automation</Link> with remotes, a keypad or a video intercom turns an ordinary pair of gates into an automatic entrance.
                  </p>
                  <p>
                    A gate that suits the house also has to suit the road outside it. Height, opening direction and the distance from the carriageway are each covered by a different set of rules, and some streets and named houses in Epping Forest district have lost the usual permitted development rights for gates altogether.
                  </p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="btn-primary mt-8">
                  Get a Free Quote
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 p-3 bg-white border border-brand-100 shadow-xl rounded-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/gates/gate-wrought-iron-open-manor-tree-lined.png" alt="Ornate wrought iron driveway gates open on an Essex estate" className="rounded-md object-cover w-full h-64 col-span-2" loading="lazy" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/gates/gate-aluminium-sliding-vertical-bar-stone-pillars.png" alt="Modern aluminium sliding gate between stone pillars" className="rounded-md object-cover w-full h-40" loading="lazy" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/gates/gate-wooden-oak-swing-cottage-flowers.png" alt="Hardwood iroko driveway gate on an Essex country property" className="rounded-md object-cover w-full h-40" loading="lazy" />
              </div>
            </div>
          </div>
        </section>

        {/* Planning and highway rules */}
        <section className="section-padding bg-gray-50">
          <div className="container-width">
            <div className="max-w-2xl mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Planning and Highway Rules for Essex Driveway Gates</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                A new gate within the height limits is normally <a href="https://www.planningportal.co.uk/permission/common-projects/fences-gates-and-garden-walls/planning-permission" target="_blank" rel="noopener noreferrer" className={inlineLink}>permitted development</a>, so it needs no planning application, provided no Article 4 direction or planning condition has removed that right and the property is not a listed building or within the curtilage of one.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-brand-200 border border-brand-200 rounded-lg overflow-hidden">
              {gateRules.map((item, i) => (
                <div key={i} className="bg-white p-7 min-h-full">
                  <div className="bg-brand-900 p-3 rounded-md text-accent-300 w-fit mb-5">{item.icon}</div>
                  <h3 className="font-display font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gate Types */}
        <section className="section-padding bg-white">
          <div className="container-width">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-12">
              <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Driveway Gate Types for Essex Properties</h2>
              <p className="text-gray-600">Electric sliding and swing gates, wooden and metal driveway gates, automation for existing gates, and repair and servicing for gates already in place.</p>
              </div>
              <Link href="/services/" className="btn-secondary">View all gate services <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map(service => (
                <Link key={service.id} href={`/services/${service.slug}/`} className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-100 border-b-4 hover:border-b-accent-400">
                  <div className="h-52 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-display font-bold text-gray-900 group-hover:text-brand-600 mb-2">{service.title}</h3>
                    <p className="text-sm text-gray-500 mb-4 line-clamp-2">{service.description}</p>
                    <span className="text-brand-600 font-medium text-sm flex items-center">
                      Explore this gate type <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Areas */}
        <section className="section-padding bg-gray-50">
          <div className="container-width">
            <div className="max-w-2xl mb-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Driveway Gates by Essex Town</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Browse driveway gate information for towns from the M25 corridor in the west to the Essex coast in the east.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-8">
              {topAreas.map(area => (
                <Link
                  key={area}
                  href={`/location/${toSlug(area)}/`}
                  className="group flex items-center gap-3 p-4 bg-white rounded-md border border-brand-100 hover:border-brand-500 hover:bg-brand-50 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-brand-500 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-brand-700">Gates in {area}</span>
                </Link>
              ))}
            </div>
            <div className="text-center">
              <Link href="/location/" className="btn-secondary">
                Browse All Essex Locations
              </Link>
            </div>
          </div>
        </section>

        {/* Cost factors */}
        <section className="section-padding bg-white">
          <div className="container-width">
            <div className="max-w-2xl mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Cost Factors for Driveway Gates in Essex</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">No two Essex entrances are priced the same, because the quote depends on the gate, the motor, the ground and the road outside. A written quote after a site survey is the figure to rely on.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {costFactors.map(factor => (
                <div key={factor.title} className="bg-white rounded-lg p-7 border border-brand-100 border-t-4 border-t-brand-700 shadow-sm">
                  <h3 className="font-display font-bold text-gray-900 mb-2">{factor.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{factor.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 bg-brand-900 rounded-2xl p-6 md:p-10 text-white text-center">
              <h3 className="text-2xl font-display font-bold mb-2">Free Quote for Your Essex Driveway</h3>
              <p className="text-brand-200 text-sm mb-6 max-w-xl mx-auto">Share your postcode, the gate type you have in mind and the width of the opening. A written quote follows a site survey, and there is no obligation to go ahead.</p>
              <button onClick={() => setIsModalOpen(true)} className="bg-white text-brand-900 font-bold py-3 px-8 rounded-xl hover:bg-brand-50 transition-colors">
                Get a Free Quote
              </button>
            </div>
          </div>
        </section>

        {/* Steps to a quote */}
        <section className="section-padding bg-gray-50">
          <div className="container-width">
            <div className="max-w-2xl mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Steps to a Driveway Gate Quote</h2>
              <p className="text-gray-600 max-w-xl mx-auto">Starting an enquiry takes less than two minutes, and nothing is agreed until you accept a written quote.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-brand-200 rounded-lg overflow-hidden border border-brand-200">
              {[
                {
                  step: '1',
                  title: 'Your Enquiry',
                  desc: 'Tell us your Essex postcode, the gate type you are considering and your approximate budget. There is no commitment at this stage.',
                },
                {
                  step: '2',
                  title: 'Site Survey',
                  desc: 'A gate installer visits to measure the opening, check the ground, the slope of the drive and the distance to the road, and confirm whether planning permission or highway consent is needed.',
                },
                {
                  step: '3',
                  title: 'Written Quote',
                  desc: 'The quote sets out the gate, the automation, the groundwork and any crossing works, so you can compare it with other quotes and decide in your own time.',
                },
              ].map(item => (
                <div key={item.step} className="bg-white p-8 text-left">
                  <h3 className="text-lg font-display font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <button onClick={() => setIsModalOpen(true)} className="btn-primary text-lg !px-8 !py-4">
                Get a Free Quote
              </button>
              <p className="text-gray-500 text-sm mt-3">Getting a quote is free and there is no obligation to go ahead.</p>
            </div>
          </div>
        </section>

        {/* Essex Context */}
        <section className="section-padding bg-white">
          <div className="container-width">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
                  Driveway Gates Built for Essex Properties
                </h2>
                <div className="space-y-5 text-gray-600 leading-relaxed">
                  <p>
                    Essex is one of the most varied counties in the south of England for residential property. The western edge, covering Loughton, Chigwell, and Buckhurst Hill, sits in the Green Belt and is characterised by large detached homes on generous plots, where wrought iron estate gates and full automation with video intercom are the standard expectation.
                  </p>
                  <p>
                    Mid Essex, covering Chelmsford, Brentwood, and Shenfield, mixes modern new-build developments with Victorian and Edwardian properties, creating demand for everything from slim aluminium sliding gates on compact driveways to bespoke hardwood gates on older homes with period detailing.
                  </p>
                  <p>
                    Coastal and rural Essex presents different challenges entirely. Salt air demands the right material specification, rural plot sizes often allow for grander gate designs, and agricultural ground conditions require experienced groundwork. These differences shape the specification from the first site visit.
                  </p>
                  <h3 className="text-xl font-display font-bold text-gray-900 pt-2">Epping Forest Article 4 Directions</h3>
                  <p>
                    Epping Forest District Council lists seven <a href="https://www.eppingforestdc.gov.uk/planning-and-building/planning-policy/article-4-directions/" target="_blank" rel="noopener noreferrer" className={inlineLink}>Article 4 directions</a> plus a newer direction for Buckhurst Hill, and three of them reach driveway gates. In <Link href="/location/loughton/" className={inlineLink}>Loughton</Link>, the Staples Road direction, made in 1996, removes the permitted development right for gates, fences and walls fronting Staples Road. The York Hill direction, made in 1999, covers gates, fences, walls or other means of enclosure fronting a highway or open space at the addresses it lists.
                  </p>
                  <p>
                    The newest, the St John&apos;s Article 4(1) Direction 2025 for the conservation area in <Link href="/location/buckhurst-hill/" className={inlineLink}>Buckhurst Hill</Link>, was made on 28 November 2025 with an intended start date of 25 June 2026. It removes the same Class A rights for the houses it names, so building or altering a gate there needs a planning application. The other five directions in the district deal with car ports, temporary uses and farm buildings rather than gates.
                  </p>
                  <p>
                    Epping Forest district has 26 conservation areas, including Staples Road, York Hill and Buckhurst Hill St Johns. A conservation area on its own does not remove the Class A allowance for gates, because the national rules carry no conservation area exclusion for them. It is the Article 4 direction that changes the position, which is why the street address matters more than the district.
                  </p>
                  <h3 className="text-xl font-display font-bold text-gray-900 pt-2">Rural Gate Security</h3>
                  <p>
                    Essex Police said in May 2026 that 72% of the county is rural. Rural crime fell overall and machinery theft incidents halved, but hare coursing rose, and the force set up a new Rural Independent Advisory Group. The Essex Rural Crime Strategy 2023-2026 focuses on farm machinery and GPS theft.
                  </p>
                  <p>
                    For farms, smallholdings and equestrian yards, automatic gates close behind every vehicle without anyone getting out, and keypad, remote or intercom access controls who can open them. A manual release and a battery backup keep a rural entrance usable when the mains supply fails.
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'West Essex: Loughton, Chigwell, Epping, Waltham Abbey', detail: 'Large plots, Green Belt properties, high-specification automation and video access control' },
                  { label: 'Mid Essex: Chelmsford, Brentwood, Shenfield, Ingatestone', detail: 'Period and new-build mix, sliding and swing gates, strong demand for bespoke hardwood' },
                  { label: 'South Essex: Rayleigh, Billericay, Basildon, Southend', detail: 'Urban and suburban driveways, space-efficient sliding systems, competitive pricing' },
                  { label: 'North Essex: Colchester, Halstead, Saffron Walden', detail: 'Rural and market town properties, traditional wrought iron and hardwood popular' },
                  { label: 'Coastal Essex: Mersea, Frinton, Burnham-on-Crouch', detail: 'Salt-resistant material specification essential, rural plot scale, larger gate designs' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <CheckCircle className="w-5 h-5 text-brand-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{item.label}</p>
                      <p className="text-gray-600 text-sm">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section-padding bg-gray-50">
          <div className="container-width">
            <FAQ faqs={homepageFaqs} title="Essex Driveway Gate Questions" />
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="section-padding bg-brand-950 text-white border-t-4 border-accent-400">
          <div className="container-width grid lg:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold !text-white mb-4">Free Quote for Driveway Gates in Essex</h2>
              <p className="text-brand-200 max-w-2xl">Send your postcode and the gate you have in mind in under two minutes. A site survey and a written quote follow, with no obligation to go ahead.</p>
            </div>
            <button onClick={() => setIsModalOpen(true)} className="btn-primary text-lg !py-4 !px-10">
              Get a Free Quote
            </button>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
