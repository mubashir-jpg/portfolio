
import { useState } from "react";
import emailjs from "emailjs-com";

export const Conttact = () => {
    const [formdata, setformdata] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);

    const service_ID = "service_bjzjfjw";
    const template_ID = "template_vx5kfma";
    const public_key = "oXtfUb1dUR-4Oab7h";

    const handlesubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await emailjs.send(
                service_ID,
                template_ID,
                formdata,
                public_key
            );

            alert("Message sent successfully!");

            setformdata({
                name: "",
                email: "",
                message: "",
            });
        } catch (error) {
            console.error(error);
            alert("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section
            id="Contact"
            className="w-full h-screen flex items-center justify-center px-4 pt-20 pb-4 overflow-hidden"
        >
            <div className="w-full max-w-md">

                <div className="text-center mb-5">
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                        Get In Touch
                    </h2>

                    <p className="text-gray-400 text-sm mt-2">
                        Have a project or opportunity? Let's connect!
                    </p>
                </div>

                <div className="glass border border-white/10 rounded-xl p-5">

                    <form onSubmit={handlesubmit} className="space-y-3">

                        <div>
                            <label className="block text-sm text-gray-300 mb-1">
                                Your Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                required
                                value={formdata.name}
                                placeholder="Enter your name"
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-blue-500"
                                onChange={(e) =>
                                    setformdata({
                                        ...formdata,
                                        name: e.target.value,
                                    })
                                }
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-gray-300 mb-1">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                required
                                value={formdata.email}
                                placeholder="Enter your email"
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none focus:border-blue-500"
                                onChange={(e) =>
                                    setformdata({
                                        ...formdata,
                                        email: e.target.value,
                                    })
                                }
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-gray-300 mb-1">
                                Your Message
                            </label>

                            <textarea
                                name="message"
                                required
                                rows={3}
                                value={formdata.message}
                                placeholder="Write your message..."
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm outline-none resize-none focus:border-blue-500"
                                onChange={(e) =>
                                    setformdata({
                                        ...formdata,
                                        message: e.target.value,
                                    })
                                }
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-50"
                        >
                            {loading ? "Sending..." : "Send Message →"}
                        </button>

                    </form>
                </div>

            </div>
        </section>
    );
};
