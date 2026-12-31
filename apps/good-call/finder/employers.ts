// The employers the finder reads. Each is a real organisation, looked at by a person before
// it went on this list, and every page is on its own website. To add one: check it is who it
// says it is, that its page gives closing dates, and that its robots.txt allows it; then run
// `npm run find-opportunities` and read what comes back.

import type { Area, Kind } from '../src/lib/opportunities-list.ts';

export interface Employer {
  org: string;
  /** Where its work is, for a listing whose page gives no place. */
  place: string;
  area: Area;
  /** Its own pages that list what is open. */
  pages: string[];
  /** For a page that only ever holds one kind of thing. */
  kind?: Kind;
  minAge?: number;
}

export const employers: Employer[] = [
  { org: 'Avon Wildlife Trust', place: 'Bristol and around', area: 'south-west', pages: ['https://www.avonwildlifetrust.org.uk/jobs'] },
  { org: 'Bannau Brycheiniog National Park Authority', place: 'Bannau Brycheiniog (Brecon Beacons)', area: 'wales', pages: ['https://beacons-npa.gov.uk/the-authority/job-vacancies/'] },
  { org: 'Beds, Cambs and Northants Wildlife Trust', place: 'Bedfordshire, Cambridgeshire and Northamptonshire', area: 'east', pages: ['https://www.wildlifebcn.org/jobs'] },
  { org: 'Berks, Bucks and Oxon Wildlife Trust', place: 'Berkshire, Buckinghamshire and Oxfordshire', area: 'south-east', pages: ['https://www.bbowt.org.uk/jobs'] },
  { org: 'Birmingham and Black Country Wildlife Trust', place: 'Birmingham and the Black Country', area: 'west-midlands', pages: ['https://www.bbcwildlife.org.uk/jobs'] },
  { org: 'Bletchley Park', place: 'Milton Keynes', area: 'south-east', pages: ['https://www.bletchleypark.org.uk/work-with-us/'] },
  { org: 'Bristol Beacon', place: 'Bristol', area: 'south-west', pages: ['https://bristolbeacon.org/about-us/jobs-opportunities'] },
  { org: 'Bristol Old Vic', place: 'Bristol', area: 'south-west', pages: ['https://bristololdvic.org.uk/about/jobs'] },
  { org: 'Bush Theatre', place: "Shepherd's Bush, London", area: 'london', pages: ['https://www.bushtheatre.co.uk/young-people/work-experience/'] },
  { org: 'Buxton Civic Association', place: "Poole's Cavern, Buxton", area: 'east-midlands', pages: ['https://buxtoncivicassociation.org.uk/recruitmentandopportunities/'] },
  { org: 'Cairngorms National Park Authority', place: 'The Cairngorms', area: 'scotland', pages: ['https://cairngorms.co.uk/the-national-park/the-park-authority/careers-and-recruitment', 'https://cairngorms.co.uk/taking-part/volunteering'] },
  { org: 'Cambridge Junction', place: 'Cambridge', area: 'east', pages: ['https://www.junction.co.uk/recruitment/'] },
  { org: 'Canterbury Cathedral', place: 'Canterbury', area: 'south-east', pages: ['https://www.canterbury-cathedral.org/get-involved/work-with-us/'] },
  { org: 'Cheshire Wildlife Trust', place: 'Cheshire', area: 'north-west', pages: ['https://www.cheshirewildlifetrust.org.uk/jobs'] },
  { org: 'Cumbria Wildlife Trust', place: 'Cumbria', area: 'north-west', pages: ['https://www.cumbriawildlifetrust.org.uk/jobs'] },
  { org: 'Curve', place: 'Leicester', area: 'east-midlands', pages: ['https://www.curveonline.co.uk/about-us/careers/'] },
  { org: 'Derby Theatre', place: 'Derby', area: 'east-midlands', pages: ['https://derbytheatre.co.uk/about-us/work-with-us/'] },
  { org: 'Dorset Wildlife Trust', place: 'Dorset', area: 'south-west', pages: ['https://www.dorsetwildlifetrust.org.uk/jobs'] },
  { org: 'Dundee Rep', place: 'Dundee', area: 'scotland', pages: ['https://dundeerep.co.uk/jobs'] },
  { org: 'Durham Cathedral', place: 'Durham', area: 'north-east', pages: ['https://www.durhamcathedral.co.uk/more/jobs'] },
  { org: 'Durham Wildlife Trust', place: 'County Durham', area: 'north-east', pages: ['https://www.durhamwt.com/jobs'] },
  { org: 'Eden Court', place: 'Inverness', area: 'scotland', pages: ['https://eden-court.co.uk/vacancies'] },
  { org: 'Essex Wildlife Trust', place: 'Essex', area: 'east', pages: ['https://www.essexwt.org.uk/get-involved/work-for-us'] },
  { org: 'Exeter Cathedral', place: 'Exeter', area: 'south-west', pages: ['https://www.exeter-cathedral.org.uk/library-and-archives-work-experience/', 'https://www.exeter-cathedral.org.uk/get-involved/youth-volunteering/'] },
  { org: 'Ffestiniog and Welsh Highland Railways', place: 'Porthmadog, Gwynedd', area: 'wales', pages: ['https://www.festrail.co.uk/jobs/'] },
  { org: 'Fitzwilliam Museum', place: 'Cambridge', area: 'east', pages: ['https://fitzmuseum.cam.ac.uk/about-us/work-with-us'] },
  { org: 'Frome Town Council', place: 'Frome, Somerset', area: 'south-west', pages: ['https://www.frometowncouncil.gov.uk/council/frome-town-council/jobs/'] },
  { org: 'Garsington Opera', place: 'Wormsley estate, Chiltern Hills', area: 'south-east', pages: ['https://garsingtonopera.org/about/jobs/'] },
  { org: 'Gwent Wildlife Trust', place: 'Gwent', area: 'wales', pages: ['https://www.gwentwildlife.org/jobs'] },
  { org: 'Herefordshire Wildlife Trust', place: 'Herefordshire', area: 'west-midlands', pages: ['https://www.herefordshirewt.org/volunteering'] },
  { org: 'Herts and Middlesex Wildlife Trust', place: 'Hertfordshire', area: 'east', pages: ['https://www.hertswildlifetrust.org.uk/jobs'] },
  { org: 'Horniman Museum and Gardens', place: 'Forest Hill, London', area: 'london', pages: ['https://www.horniman.ac.uk/about-the-horniman/jobs/'] },
  { org: 'John Innes Centre', place: 'Norwich', area: 'east', pages: ['https://jic.ac.uk/training-careers/'] },
  { org: 'Lancashire Wildlife Trust', place: 'Lancashire, Manchester and North Merseyside', area: 'north-west', pages: ['https://www.lancswt.org.uk/jobs'] },
  { org: 'Leeds Playhouse', place: 'Leeds', area: 'yorkshire', pages: ['https://www.leedsplayhouse.org.uk/about-us/vacancies/'] },
  { org: 'Leicestershire and Rutland Wildlife Trust', place: 'Leicestershire and Rutland', area: 'east-midlands', pages: ['https://www.lrwt.org.uk/jobs'] },
  { org: 'Lifeworks, a learning disability charity', place: 'Dartington, Devon', area: 'south-west', pages: ['https://lifeworks-uk.org/work-for-lifeworks/vacancies/'] },
  { org: 'Lincoln Cathedral', place: 'Lincoln', area: 'east-midlands', pages: ['https://lincolncathedral.com/current-vacancies/'] },
  { org: 'Lincolnshire Wildlife Trust', place: 'Lincolnshire', area: 'east-midlands', pages: ['https://www.lincstrust.org.uk/jobs'] },
  { org: 'Loch Lomond and The Trossachs National Park Authority', place: 'Balloch, West Dunbartonshire', area: 'scotland', pages: ['https://www.lochlomond-trossachs.org/park-authority/careers-with-us/'] },
  { org: 'New Wolsey Theatre', place: 'Ipswich', area: 'east', pages: ['https://www.wolseytheatre.co.uk/about-us/jobs/'] },
  { org: 'Norfolk Wildlife Trust', place: 'Norfolk', area: 'east', pages: ['https://www.norfolkwildlifetrust.org.uk/YouthAction/work-experience'] },
  { org: 'North Wales Wildlife Trust', place: 'North Wales', area: 'wales', pages: ['https://www.northwaleswildlifetrust.org.uk/jobs'] },
  { org: 'Northumberland National Park Authority', place: 'Hexham, Northumberland', area: 'north-east', pages: ['https://www.northumberlandnationalpark.org.uk/about-us/jobs-volunteering/jobs/'] },
  { org: 'Nottinghamshire Wildlife Trust', place: 'Nottinghamshire', area: 'east-midlands', pages: ['https://www.nottinghamshirewildlife.org/jobs', 'https://www.nottinghamshirewildlife.org/volunteer'] },
  { org: 'Octagon Theatre Bolton', place: 'Bolton', area: 'north-west', pages: ['https://octagonbolton.co.uk/jobs'] },
  { org: 'Opera North', place: 'Leeds', area: 'yorkshire', pages: ['https://www.operanorth.co.uk/about-us/jobs/'] },
  { org: 'Pembrokeshire Coast National Park Authority', place: 'Pembrokeshire', area: 'wales', pages: ['https://www.pembrokeshirecoast.wales/about-the-national-park-authority/jobs/'] },
  { org: 'Penzance Council', place: 'Penzance, Cornwall', area: 'south-west', pages: ['https://www.penzance-tc.gov.uk/work-for-us/'] },
  { org: 'Pitlochry Festival Theatre', place: 'Pitlochry, Perthshire', area: 'scotland', pages: ['https://www.pitlochryfestivaltheatre.com/join-our-team/'] },
  { org: 'Polka Theatre', place: 'Wimbledon, London', area: 'london', pages: ['https://polkatheatre.com/jobs/'] },
  { org: 'Severn Rivers Trust', place: 'Worcestershire', area: 'west-midlands', pages: ['https://www.severnriverstrust.com/careers/'] },
  { org: 'Shropshire Wildlife Trust', place: 'Shropshire', area: 'west-midlands', pages: ['https://www.shropshirewildlifetrust.org.uk/jobs'] },
  { org: 'Somerset Wildlife Trust', place: 'Somerset', area: 'south-west', pages: ['https://www.somersetwildlife.org/jobs'] },
  { org: 'South Downs National Park Authority', place: 'South Downs', area: 'south-east', pages: ['https://www.southdowns.gov.uk/national-park-authority/our-people/careers/', 'https://www.southdowns.gov.uk/learning-and-youth-volunteering/schools-groups/career-education-and-work-experience/'] },
  { org: 'Staffordshire Wildlife Trust', place: 'Staffordshire', area: 'west-midlands', pages: ['https://www.staffs-wildlife.org.uk/jobs'] },
  { org: 'Stratford East', place: 'Stratford, London', area: 'london', pages: ['https://www.stratfordeast.com/jobs/'] },
  { org: 'Suffolk Wildlife Trust', place: 'Suffolk', area: 'east', pages: ['https://www.suffolkwildlifetrust.org/careers'] },
  { org: 'Surrey Wildlife Trust', place: 'Surrey', area: 'south-east', pages: ['https://www.surreywildlifetrust.org/jobs'] },
  { org: 'Sussex Wildlife Trust', place: 'Sussex', area: 'south-east', pages: ['https://sussexwildlifetrust.org.uk/our-cause/join-the-team/'] },
  { org: 'Tees Rivers Trust', place: 'Tees Valley', area: 'north-east', pages: ['https://www.teesriverstrust.org/vacancies'] },
  { org: 'Theatre Royal Bath', place: 'Bath', area: 'south-west', pages: ['https://www.theatreroyal.org.uk/job-vacancies/'] },
  { org: 'Theatre Royal Plymouth', place: 'Plymouth', area: 'south-west', pages: ['https://theatreroyal.com/hiring'] },
  { org: 'Trees for Life', place: 'The Scottish Highlands', area: 'scotland', pages: ['https://treesforlife.org.uk/about-us/work-with-us/'] },
  { org: 'Turner Contemporary', place: 'Margate', area: 'south-east', pages: ['https://turnercontemporary.org/people-policies/jobs-opportunities'] },
  { org: 'Ulster Wildlife', place: 'Northern Ireland', area: 'northern-ireland', pages: ['https://www.ulsterwildlife.org/jobs', 'https://www.ulsterwildlife.org/student-placements'] },
  { org: 'Unicorn Theatre', place: 'London Bridge, London', area: 'london', pages: ['https://www.unicorntheatre.com/jobs'] },
  { org: 'Watts Gallery', place: 'Compton, Surrey', area: 'south-east', pages: ['https://wattsgallery.org.uk/about/join-our-team'] },
  { org: 'Weald and Downland Living Museum', place: 'Singleton, West Sussex', area: 'south-east', pages: ['https://www.wealddown.co.uk/jobs/'] },
  { org: 'Wessex Archaeology', place: 'Salisbury', area: 'south-west', pages: ['https://www.wessexarch.co.uk/vacancies'] },
  { org: 'Weston-super-Mare Town Council', place: 'Weston-super-Mare', area: 'south-west', pages: ['https://wsm-tc.gov.uk/town-council-people/vacancies/'] },
  { org: 'Whizz Kidz, a charity for young wheelchair users', place: 'UK', area: 'uk', pages: ['https://www.whizz-kidz.org.uk/about-us/careers/current-opportunities/'] },
  { org: 'Wildlife Trust of South and West Wales', place: 'South and West Wales', area: 'wales', pages: ['https://www.welshwildlife.org/jobs', 'https://www.welshwildlife.org/get-involved/volunteer'] },
  { org: 'Wiltshire Creative', place: 'Salisbury', area: 'south-west', pages: ['https://www.wiltshirecreative.co.uk/jobs'] },
  { org: 'Wiltshire Wildlife Trust', place: 'Wiltshire', area: 'south-west', pages: ['https://www.wiltshirewildlife.org/jobs'] },
  { org: 'Worcestershire Wildlife Trust', place: 'Worcestershire', area: 'west-midlands', pages: ['https://www.worcswildlifetrust.co.uk/jobs', 'https://www.worcswildlifetrust.co.uk/volunteering-opportunities'] },
  { org: 'Yorkshire Dales National Park Authority', place: 'Bainbridge, North Yorkshire', area: 'yorkshire', pages: ['https://www.yorkshiredales.org.uk/support-and-opportunities/jobs-careers', 'https://www.yorkshiredales.org.uk/support-and-opportunities/get-involved/volunteering/opportunities'] },
  { org: 'Yorkshire Sculpture Park', place: 'Near Wakefield', area: 'yorkshire', pages: ['https://ysp.org.uk/jobs-and-opportunities'] },
];
