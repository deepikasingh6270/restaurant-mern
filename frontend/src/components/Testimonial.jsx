export default function Testimonial() {
    const testimonials = [
        {
            name: "Donald Jackman",
            role: "Content Creator",
            image: "https://images.unsplash.com/photo-1713946598186-8e28275719b9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFuYWdlcnxlbnwwfHwwfHx8MA%3D%3D",
            text: "I've been using prebuiltui for nearly two years, primarily for web pages and it has been incredibly user-friendly, making my work much easier."
        },
        {
            name: "Richard Nelson",
            role: "Instagram Influencer",
            image: "https://media.istockphoto.com/id/2199362884/photo/caucasian-business-man-portrait-in-the-city.webp?a=1&b=1&s=612x612&w=0&k=20&c=TB-9tD2eMtsNi4AG7AOsNomvfC9auurOd4mI-shBdz0=",
            text: "I've been using this website for nearly a year, primarily for web apps and it has been incredibly amazing, making my work much easier."
        },
        {
            name: "Sophia Martinez",
            role: "Restaurant Manager",
            image: "https://media.istockphoto.com/id/1308635869/photo/young-business-woman-stock-photo.webp?a=1&b=1&s=612x612&w=0&k=20&c=TDzQQe8vLQXC4GBPBZNzVIBVoOW0aJqdSRuHQqgp9yw=",
            text: "I've been managing our restaurant using this platform for nearly two years. It has helped streamline reservations, track inventory, and enhance customer experience effortlessly."
        }
    ];

    const Star = () => (
        <svg width="18" height="18" viewBox="0 0 22 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.525.464a.5.5 0 0 1 .95 0l2.107 6.482a.5.5 0 0 0 .475.346h6.817a.5.5 0 0 1 .294.904l-5.515 4.007a.5.5 0 0 0-.181.559l2.106 6.483a.5.5 0 0 1-.77.559l-5.514-4.007a.5.5 0 0 0-.588 0l-5.514 4.007a.5.5 0 0 1-.77-.56l2.106-6.482a.5.5 0 0 0-.181-.56L.832 8.197a.5.5 0 0 1 .294-.904h6.817a.5.5 0 0 0 .475-.346z" fill="#FF532E"/>
        </svg>
    );

    return (
        <div className="my-12 flex flex-wrap items-center justify-center gap-6 pt-14">
            {testimonials.map((testimonial, idx) => (
                <div key={idx} className="text-sm w-80 border border-gray-200 pb-6 rounded-lg bg-white shadow-[0px_4px_15px_0px] shadow-black/5">
                    <div className="flex flex-col items-center px-5 py-4 relative">
                        <img
                            className="h-24 w-24 absolute -top-14 rounded-full"
                            src={testimonial.image}
                            alt={`${testimonial.name}-image`}
                        />
                        <div className="pt-8 text-center">
                            <h1 className="text-lg font-medium text-gray-800">{testimonial.name}</h1>
                            <p className="text-gray-800/80">{testimonial.role}</p>
                        </div>
                    </div>
                    <p className="text-gray-500 px-6 text-center">{testimonial.text}</p>
                    <div className="flex justify-center pt-4">
                        <div className="flex gap-0.5">
                            {[...Array(5)].map((_, index) => (
                                <Star key={index} />
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}