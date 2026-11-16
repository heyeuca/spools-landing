import Mark from "@/components/Mark";
import type { Content } from "@/lib/content";

// A drawing of the app's library screen, not a screenshot (the posts, avatars
// and photo in public/preview/ are made up): the header (folder,
// mark, settings), the search field and saved posts, laid out like the app.
// The icons are the app's own symbols (folder, gearshape, magnifyingglass)
// exported as alpha masks to public/ui/.
export default function PhoneMock({ phone }: { phone: Content["phone"] }) {
  return (
    <div className="phone" role="img" aria-label={phone.ariaLabel}>
      <div className="phone-screen" aria-hidden="true">
        <div className="phone-bar">
          <span className="phone-icon phone-icon-folder" />
          <Mark className="phone-mark" />
          <span className="phone-icon phone-icon-gear" />
        </div>
        <div className="phone-search">
          <span className="phone-icon phone-icon-search" />
          {phone.search}
        </div>
        {phone.posts.map((post) => (
          <div className="phone-post" key={post.handle}>
            <img className="phone-avatar" src={post.avatar} alt="" />
            <div className="phone-post-body">
              <p className="phone-post-head">
                <b>{post.handle}</b> <span>{post.time}</span>
              </p>
              <p>{post.text}</p>
              {post.photo && (
                <img className="phone-photo" src={post.photo} alt="" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
