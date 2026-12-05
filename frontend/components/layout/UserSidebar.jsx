import Sidebar from './Sidebar';

const ITEMS = [
  { href: '/user', label: 'News Feed', icon: 'feed' },
  { href: '/user/submit', label: 'Submit Practice', icon: 'submit' },
  { href: '/user/my-practices', label: 'My Practices', icon: 'folder' },
];
export default function UserSidebar(props) {
  return <Sidebar title="Employee Portal" items={ITEMS} {...props} />;
}
