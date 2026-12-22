import Profile from "../Profile/Profile";
import Friends from "../Friends/Friends";
import Header from "../Layouts/Header/Header";
import Navigation from "../Layouts/Navigation/Navigation";
import Settings from "../Settings/Settings";
import About from "../About/About";
import Chats from "../Chat/Chats";
import React, { useEffect } from "react";
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {observer} from "mobx-react-lite";
import './Home.css';
import Wiki from "../Wiki/Wiki";
import WikiCreate from "../Wiki/WikiCreate";
import WikiArticle from "../Wiki/WikiArticle";

function Home() {
    const navigate = useNavigate();
    let params = useParams();
    const location = useLocation();

    useEffect(() => {
        localStorage.removeItem('name');
        localStorage.removeItem('surname');
        localStorage.removeItem('email');
        localStorage.removeItem('password');
        localStorage.removeItem('mbtiType');

        if (!(localStorage.getItem('userId') && (localStorage.getItem('aToken') || localStorage.getItem('rToken')))) {
            navigate('/login');
            window.location.reload();
        }
        if (location.pathname == "/") {
            navigate('/profile/' + localStorage.getItem('userId'));
            window.location.reload();
        }
    }, []);

    return (
        <div className="home">
            <Header />
            <div className="home__bg">
            <div className="home__wrapper">
                <Navigation></Navigation>
                {location.pathname === '/profile/' + params.userId && <Profile key={params.userId} />}
                {location.pathname === '/profile/' + params.userId + '/friends' && <Friends key={params.userId} />}
                {location.pathname === '/friends' && <Friends />}
                {location.pathname === "/settings" && <Settings />}
                {location.pathname === "/about" && <About />}
                {location.pathname === "/messages" && <Chats />}
                {location.pathname === "/wiki" && <Wiki/>}
                {location.pathname === '/wiki/' + params.wikiId && <WikiArticle key={params.wikiId}/>}
                {location.pathname === "/wiki/create" && <WikiCreate/>}
            </div>
            </div>
        </div>
    );
};

export default observer(Home);

