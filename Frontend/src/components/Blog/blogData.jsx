// Plain JS data; image paths aligned with /src/assets/images
const blogData = [
  {
    id: 1,
    title: "What is a Toll Free Number : How Can You Get One ?",
    paragraph:
      "A toll free number is a phone number that allows callers to reach a business or individual without incurring any long-distance charges.",
    image: "/src/assets/images/blog/blog-01.jpg",
    author: {
      name: "Samuyl Joshi",
      image: "/src/assets/images/blog/author-01.png",
      designation: "Graphic Designer",
    },
    tags: ["Blog", "Telecom"],
    publishDate: "Jun 11, 2023",
    slug: "what-is-toll-free-number",
    content: [
      {
        type: "paragraph",
        text: "A toll free number is a phone number that allows callers to reach a business or individual without incurring any long-distance charges. The business or individual who owns the toll-free number pays for the calls instead of the caller.",
      },
      {
        type: "paragraph",
        text: "Toll-free numbers typically start with area codes such as 800, 888, 877, 866, 855, 844, or 833. These numbers are widely used by businesses to provide customer service, sales support, and other services without requiring customers to pay for the call.",
      },
      {
        type: "image",
        src: "/src/assets/images/blog/blog-details-01.jpg",
        alt: "Toll Free Number",
      },
      {
        type: "paragraph",
        text: "Getting a toll-free number is a straightforward process. You can obtain one through various service providers, including telecommunications companies and VoIP providers. The process typically involves selecting your preferred number, choosing a service plan, and setting up call routing options.",
      },
    ],
    relatedPosts: [
      {
        title:
          "How to choose between a Toll Free and Vanity Number for your business",
        image: "/src/assets/images/blog/blog-02.jpg",
        slug: "toll-free-vs-vanity-number",
        date: "May 13, 2023",
      },
      {
        title: "8 Key Benefits of Call Forwarding for Businesses",
        image: "/src/assets/images/blog/blog-03.jpg",
        slug: "benefits-of-call-forwarding",
        date: "Apr 20, 2023",
      },
    ],
  },
  {
    id: 2,
    title:
      "How to choose between a Toll Free and Vanity Number for your business",
    paragraph:
      "In a world saturated with constant communication, capturing the attention of your target audience has become more challenging than ever.",
    image: "/src/assets/images/blog/blog-02.jpg",
    author: {
      name: "Musharof Chy",
      image: "/src/assets/images/blog/author-02.png",
      designation: "Content Writer",
    },
    tags: ["Blog", "Business"],
    publishDate: "May 13, 2023",
    slug: "toll-free-vs-vanity-number",
    content: [
      {
        type: "paragraph",
        text: "Choosing between a toll-free number and a vanity number for your business can be a crucial decision that impacts your brand's visibility and customer accessibility.",
      },
      {
        type: "paragraph",
        text: "Toll-free numbers are great for businesses that want to provide free calling options to their customers, while vanity numbers are memorable phone numbers that spell out words or phrases related to your business.",
      },
      {
        type: "image",
        src: "/src/assets/images/blog/blog-details-02.jpg",
        alt: "Business Communication",
      },
      {
        type: "paragraph",
        text: "When making this decision, consider factors such as your target audience, marketing strategy, and budget. Both options have their unique advantages and can significantly impact your business's communication strategy.",
      },
    ],
    relatedPosts: [
      {
        title: "What is a Toll Free Number : How Can You Get One ?",
        image: "/src/assets/images/blog/blog-01.jpg",
        slug: "what-is-toll-free-number",
        date: "Jun 11, 2023",
      },
      {
        title: "8 Key Benefits of Call Forwarding for Businesses",
        image: "/src/assets/images/blog/blog-03.jpg",
        slug: "benefits-of-call-forwarding",
        date: "Apr 20, 2023",
      },
    ],
  },
  {
    id: 3,
    title: "8 Key Benefits of Call Forwarding for Businesses",
    paragraph:
      "Call forwarding is a telephone service that allows you to route incoming calls from one phone number to another.",
    image: "/src/assets/images/blog/blog-03.jpg",
    author: {
      name: "Lethium Deo",
      image: "/src/assets/images/blog/author-03.png",
      designation: "Graphic Designer",
    },
    tags: ["Blog", "Technology"],
    publishDate: "Apr 20, 2023",
    slug: "benefits-of-call-forwarding",
    content: [
      {
        type: "paragraph",
        text: "Call forwarding is an essential feature for modern businesses, offering flexibility and improved customer service capabilities.",
      },
      {
        type: "paragraph",
        text: "The benefits of call forwarding include improved accessibility, better customer service, increased productivity, and enhanced business continuity.",
      },
      {
        type: "image",
        src: "/src/assets/images/blog/blog-details-03.jpg",
        alt: "Call Forwarding",
      },
      {
        type: "paragraph",
        text: "Implementing call forwarding can help businesses maintain constant communication with their customers, even when employees are working remotely or outside of regular business hours.",
      },
    ],
    relatedPosts: [
      {
        title: "What is a Toll Free Number : How Can You Get One ?",
        image: "/src/assets/images/blog/blog-01.jpg",
        slug: "what-is-toll-free-number",
        date: "Jun 11, 2023",
      },
      {
        title:
          "How to choose between a Toll Free and Vanity Number for your business",
        image: "/src/assets/images/blog/blog-02.jpg",
        slug: "toll-free-vs-vanity-number",
        date: "May 13, 2023",
      },
    ],
  },
];

export default blogData;
