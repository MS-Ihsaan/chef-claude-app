import chefClaudeLogo from "../assets/chef.png"

export default function Header() {
    return (
        <header>
            <img src={chefClaudeLogo} alt="chefClaudeLogo" />
            <h1>Chef Claude</h1>
        </header>
    )
}