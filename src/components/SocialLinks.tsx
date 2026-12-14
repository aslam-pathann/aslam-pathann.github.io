import { Linkedin, Github, Instagram, Mail } from "lucide-react";
import { profile } from "../data/content";

const email = "pathanaslam1280@gmail.com";

export default function SocialLinks() {
  return <div className="hunt-links">
          <span>Find me on</span>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} aria-hidden="true"/>LinkedIn</a>
          <a href="https://github.com/aslam-pathann" target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true"/>GitHub</a>
          <a href="https://www.instagram.com/0xaslam_xploit/" target="_blank" rel="noopener noreferrer"><Instagram size={16} aria-hidden="true"/>Instagram</a>
          <a href={"mailto:"+email} aria-label={"Email "+email}><Mail size={16} aria-hidden="true"/>{email}</a>
        </div>;
}
