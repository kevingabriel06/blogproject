import React from "react";
import BlogList from "./BlogList";

function Newsfeed(){

    return(
    <section>
		<div className="gap gray-bg">
			<div className="container">
				<div className="row">
					<div className="col-lg-12">
						<div className="row merged20" id="page-contents">
							<div className="col-lg-3">
								<aside className="sidebar static">
									<div className="widget">
										<h4 className="widget-title">Shortcuts</h4>
										<ul className="naves">
											<li>
												<i className="ti-clipboard"></i>
												<a href="newsfeed.html" title="">News feed</a>
											</li>
											<li>
												<i className="fa fa-bar-chart-o"></i>
												<a href="insights.html" title="">insights</a>
											</li>
											<li>
												<i className="ti-power-off"></i>
												<a href="landing.html" title="">Logout</a>
											</li>
										</ul>
									</div>
									<div className="widget">
										<h4 className="widget-title">Recent Activity</h4>
										<ul className="activitiez">
											<li>
												<div className="activity-meta">
													<i>10 hours Ago</i>
													<span><a href="#" title="">Commented on Video posted </a></span>
													<h6>by <a href="time-line.html">black demon.</a></h6>
												</div>
											</li>
											<li>
												<div className="activity-meta">
													<i>30 Days Ago</i>
													<span><a href="#" title="">Posted your status. “Hello guys, how are you?”</a></span>
												</div>
											</li>
											<li>
												<div className="activity-meta">
													<i>2 Years Ago</i>
													<span><a href="#" title="">Share a video on her timeline.</a></span>
													<h6>"<a href="#">you are so funny mr.been.</a>"</h6>
												</div>
											</li>
										</ul>
									</div>
									<div className="widget stick-widget">
										<h4 className="widget-title">Who's follownig</h4>
										<ul className="followers">
											<li>
												{/* <figure><img src="images/resources/friend-avatar2.jpg" alt=""></figure> */}
												<div className="friend-meta">
													<h4><a href="time-line.html" title="">Kelly Bill</a></h4>
													<a href="#" title="" className="underline">Add Friend</a>
												</div>
											</li>
											<li>
												{/* <figure><img src="images/resources/friend-avatar4.html" alt=""></figure> */}
												<div className="friend-meta">
													<h4><a href="time-line.html" title="">Issabel</a></h4>
													<a href="#" title="" className="underline">Add Friend</a>
												</div>
											</li>
										</ul>
									</div>
								</aside>
							</div>
							<div className="col-lg-6">
								<div className="central-meta new-pst">
									<div className="new-postbox">
										<figure>
											{/* <img src="images/resources/admin2.html" alt=""> */}
										</figure>
										<div className="newpst-input">
											<form method="post">
												<textarea rows="2" placeholder="write something"></textarea>
												<div className="attachments">
													<ul>
														<li>
															<i className="fa fa-music"></i>
															<label className="fileContainer">
																{/* <input type="file"> */}
															</label>
														</li>
														<li>
															<i className="fa fa-image"></i>
															<label className="fileContainer">
																{/* <input type="file"> */}
															</label>
														</li>
														<li>
															<i className="fa fa-video-camera"></i>
															<label className="fileContainer">
																{/* <input type="file"> */}
															</label>
														</li>
														<li>
															<i className="fa fa-camera"></i>
															<label className="fileContainer">
																{/* <input type="file"> */}
															</label>
														</li>
														<li>
															<button type="submit">Post</button>
														</li>
													</ul>
												</div>
											</form>
										</div>
									</div>
								</div>
								<div className="loadMore"> </div>
								<div className="central-meta item">
									<div className="user-post">
										<div className="friend-info">
											<figure>
												{/* <img src="images/resources/friend-avatar10.html" alt=""> */}
											</figure>
											<div className="friend-name">
												<ins><a href="time-line.html" title="">Janice Griffith</a></ins>
												<span>published: june,2 2018 19:PM</span>
											</div>
											<div className="post-meta">
												{/* <img src="images/resources/user-post.html" alt=""> */}
												<div className="we-video-info">
													<ul>
														<li>
															<span className="views" data-toggle="tooltip" title="views">
																<i className="fa fa-eye"></i>
																<ins>1.2k</ins>
															</span>
														</li>
														<li>
															<span className="comment" data-toggle="tooltip" title="Comments">
																<i className="fa fa-comments-o"></i>
																<ins>52</ins>
															</span>
														</li>
														<li>
															<span className="like" data-toggle="tooltip" title="like">
																<i className="ti-heart"></i>
																<ins>2.2k</ins>
															</span>
														</li>
														<li>
															<span className="dislike" data-toggle="tooltip" title="dislike">
																<i className="ti-heart-broken"></i>
																<ins>200</ins>
															</span>
														</li>
														<li className="social-media">
															<div className="menu">
															  <div className="btn trigger"><i className="fa fa-share-alt"></i></div>
															  <div className="rotater">
																<div className="btn btn-icon"><a href="#" title=""><i className="fa fa-html5"></i></a></div>
															  </div>
															  <div className="rotater">
																<div className="btn btn-icon"><a href="#" title=""><i className="fa fa-facebook"></i></a></div>
															  </div>
															  <div className="rotater">
																<div className="btn btn-icon"><a href="#" title=""><i className="fa fa-google-plus"></i></a></div>
															  </div>
															  <div className="rotater">
																<div className="btn btn-icon"><a href="#" title=""><i className="fa fa-twitter"></i></a></div>
															  </div>
															  <div className="rotater">
																<div className="btn btn-icon"><a href="#" title=""><i className="fa fa-css3"></i></a></div>
															  </div>
															  <div className="rotater">
																<div className="btn btn-icon"><a href="#" title=""><i className="fa fa-instagram"></i></a>
																</div>
															  </div>
																<div className="rotater">
																<div className="btn btn-icon"><a href="#" title=""><i className="fa fa-dribbble"></i></a>
																</div>
															  </div>
															  <div className="rotater">
																<div className="btn btn-icon"><a href="#" title=""><i className="fa fa-pinterest"></i></a>
																</div>
															  </div>

															</div>
														</li>
													</ul>
												</div>
												<div className="description">
													
													<p>
														World's most beautiful car in Curabitur <a href="#" title="">#test drive booking !</a> the most beatuiful car available in america and the saudia arabia, you can book your test drive by our official website
													</p>
												</div>
											</div>
										</div>
										<div className="coment-area">
											<ul className="we-comet">
												<li>
													<div className="comet-avatar">
														{/* <img src="images/resources/comet-1.html" alt=""> */}
													</div>
													<div className="we-comment">
														<div className="coment-head">
															<h5><a href="time-line.html" title="">Jason borne</a></h5>
															<span>1 year ago</span>
															<a className="we-reply" href="#" title="Reply"><i className="fa fa-reply"></i></a>
														</div>
														<p>we are working for the dance and sing songs. this car is very awesome for the youngster. please vote this car and like our post</p>
													</div>
													<ul>
														<li>
															<div className="comet-avatar">
																{/* <img src="images/resources/comet-2.html" alt=""> */}
															</div>
															<div className="we-comment">
																<div className="coment-head">
																	<h5><a href="time-line.html" title="">alexendra dadrio</a></h5>
																	<span>1 month ago</span>
																	<a className="we-reply" href="#" title="Reply"><i className="fa fa-reply"></i></a>
																</div>
																<p>yes, really very awesome car i see the features of this car in the official website of <a href="#" title="">#Mercedes-Benz</a> and really impressed :-)</p>
															</div>
														</li>
														<li>
															<div className="comet-avatar">
																{/* <img src="images/resources/comet-3.jpg" alt=""> */}
															</div>
															<div className="we-comment">
																<div className="coment-head">
																	<h5><a href="time-line.html" title="">Olivia</a></h5>
																	<span>16 days ago</span>
																	<a className="we-reply" href="#" title="Reply"><i className="fa fa-reply"></i></a>
																</div>
																<p>i like lexus cars, lexus cars are most beautiful with the awesome features, but this car is really outstanding than lexus</p>
															</div>
														</li>
													</ul>
												</li>
												<li>
													<div className="comet-avatar">
														{/* <img src="images/resources/comet-1.html" alt=""> */}
													</div>
													<div className="we-comment">
														<div className="coment-head">
															<h5><a href="time-line.html" title="">Donald Trump</a></h5>
															<span>1 week ago</span>
															<a className="we-reply" href="#" title="Reply"><i className="fa fa-reply"></i></a>
														</div>
														<p>we are working for the dance and sing songs. this video is very awesome for the youngster. please vote this video and like our channel
															<i className="em em-smiley"></i>
														</p>
													</div>
												</li>
												<li>
													<a href="#" title="" className="showmore underline">more comments</a>
												</li>
												<li className="post-comment">
													<div className="comet-avatar">
														{/* <img src="images/resources/comet-1.html" alt=""> */}
													</div>
													<div className="post-comt-box">
														<form method="post">
															<textarea placeholder="Post your comment"></textarea>
															<div className="add-smiles">
																<span className="em em-expressionless" title="add icon"></span>
															</div>
															<div className="smiles-bunch">
																<i className="em em---1"></i>
																<i className="em em-smiley"></i>
																<i className="em em-anguished"></i>
																<i className="em em-laughing"></i>
																<i className="em em-angry"></i>
																<i className="em em-astonished"></i>
																<i className="em em-blush"></i>
																<i className="em em-disappointed"></i>
																<i className="em em-worried"></i>
																<i className="em em-kissing_heart"></i>
																<i className="em em-rage"></i>
																<i className="em em-stuck_out_tongue"></i>
															</div>
															<button type="submit"></button>
														</form>	
													</div>
												</li>
											</ul>
										</div>
									</div>
								</div>
								<BlogList />
							</div>
							<div className="col-lg-3">
								<aside className="sidebar static">
									<div className="widget">
										<h4 className="widget-title">Your page</h4>	
										<div className="your-page">
											<figure>
												{/* <a href="#" title=""><img src="images/resources/friend-avatar9.html" alt=""></a> */}
											</figure>
											<div className="page-meta">
												<a href="#" title="" className="underline">My page</a>
												<span><i className="ti-comment"></i><a href="insight.html" title="">Messages <em>9</em></a></span>
												<span><i className="ti-bell"></i><a href="insight.html" title="">Notifications <em>2</em></a></span>
											</div>
											<div className="page-likes">
												<ul className="nav nav-tabs likes-btn">
													<li className="nav-item"><a className="active" href="#link1" data-toggle="tab">likes</a></li>
													 <li className="nav-item"><a className="" href="#link2" data-toggle="tab">views</a></li>
												</ul>
												
												<div className="tab-content">
												  <div className="tab-pane active fade show " id="link1" >
													<span><i className="ti-heart"></i>884</span>
													  <a href="#" title="weekly-likes">35 new likes this week</a>
													  <div className="users-thumb-list">
														<a href="#" title="Anderw" data-toggle="tooltip">
															{/* <img src="images/resources/userlist-1.html" alt="">   */}
														</a>
														<a href="#" title="frank" data-toggle="tooltip">
															{/* <img src="images/resources/userlist-2.html" alt="">   */}
														</a>
														<a href="#" title="Sara" data-toggle="tooltip">
															{/* <img src="images/resources/userlist-3.jpg" alt="">   */}
														</a>
														<a href="#" title="Amy" data-toggle="tooltip">
															{/* <img src="images/resources/userlist-4.jpg" alt="">   */}
														</a>
														<a href="#" title="Ema" data-toggle="tooltip">
															{/* <img src="images/resources/userlist-5.html" alt="">   */}
														</a>
														<a href="#" title="Sophie" data-toggle="tooltip">
															{/* <img src="images/resources/userlist-6.jpg" alt="">   */}
														</a>
														<a href="#" title="Maria" data-toggle="tooltip">
															{/* <img src="images/resources/userlist-7.html" alt="">   */}
														</a>  
													  </div>
												  </div>
												  <div className="tab-pane fade" id="link2" >
													  <span><i className="ti-eye"></i>440</span>
													  <a href="#" title="weekly-likes">440 new views this week</a>
													  <div className="users-thumb-list">
														<a href="#" title="Anderw" data-toggle="tooltip">
															{/* <img src="images/resources/userlist-1.html" alt="">   */}
														</a>
														<a href="#" title="frank" data-toggle="tooltip">
															{/* <img src="images/resources/userlist-2.html" alt="">   */}
														</a>
														<a href="#" title="Sara" data-toggle="tooltip">
															{/* <img src="images/resources/userlist-3.jpg" alt="">   */}
														</a>
														<a href="#" title="Amy" data-toggle="tooltip">
															{/* <img src="images/resources/userlist-4.jpg" alt="">   */}
														</a>
														<a href="#" title="Ema" data-toggle="tooltip">
															{/* <img src="images/resources/userlist-5.html" alt="">   */}
														</a>
														<a href="#" title="Sophie" data-toggle="tooltip">
															{/* <img src="images/resources/userlist-6.jpg" alt="">   */}
														</a>
														<a href="#" title="Maria" data-toggle="tooltip">
															{/* <img src="images/resources/userlist-7.html" alt="">   */}
														</a>  
													  </div>
												  </div>
												</div>
											</div>
										</div>
									</div>
									<div className="widget">
										<div className="banner medium-opacity bluesh">
											<div className="baner-top">
												{/* <span><img alt="" src="images/book-icon.png"></span> */}
												<i className="fa fa-ellipsis-h"></i>
											</div>
											<div className="banermeta">
												<p>
													create your own favourit page.
												</p>
												<span>like them all</span>
												<a data-ripple="" title="" href="#">start now!</a>
											</div>
										</div>											
									</div>
									<div className="widget friend-list stick-widget">
										<h4 className="widget-title">Friends</h4>
										<div id="searchDir"></div>
										<ul id="people-list" className="friendz-list">
											<li>
												<figure>
													{/* <img src="images/resources/friend-avatar.jpg" alt=""> */}
													<span className="status f-online"></span>
												</figure>
												<div className="friendz-meta">
													<a href="time-line.html">bucky barnes</a>
													<i>wintersolder@gmail.com</i>
												</div>
											</li>
											<li>
												<figure>
													{/* <img src="images/resources/friend-avatar2.jpg" alt=""> */}
													<span className="status f-away"></span>
												</figure>
												<div className="friendz-meta">
													<a href="time-line.html">Sarah Loren</a>
													<i>barnes@gmail.com</i>
												</div>
											</li>
											<li>
												<figure>
													{/* <img src="images/resources/friend-avatar3.html" alt=""> */}
													<span className="status f-off"></span>
												</figure>
												<div className="friendz-meta">
													<a href="time-line.html">jason borne</a>
													<i>jasonb@gmail.com</i>
												</div>
											</li>
											<li>
												<figure>
													{/* <img src="images/resources/friend-avatar4.html" alt=""> */}
													<span className="status f-off"></span>
												</figure>
												<div className="friendz-meta">
													<a href="time-line.html">Cameron diaz</a>
													<i>jasonb@gmail.com</i>
												</div>
											</li>
											<li>
												
												<figure>
													{/* <img src="images/resources/friend-avatar5.jpg" alt=""> */}
													<span className="status f-online"></span>
												</figure>
												<div className="friendz-meta">
													<a href="time-line.html">daniel warber</a>
													<i>jasonb@gmail.com</i>
												</div>
											</li>
											<li>
												
												<figure>
													{/* <img src="images/resources/friend-avatar6.html" alt=""> */}
													<span className="status f-away"></span>
												</figure>
												<div className="friendz-meta">
													<a href="time-line.html">andrew</a>
													<i>jasonb@gmail.com</i>
												</div>
											</li>
											<li>
												
												<figure>
													{/* <img src="images/resources/friend-avatar7.jpg" alt=""> */}
													<span className="status f-off"></span>
												</figure>
												<div className="friendz-meta">
													<a href="time-line.html">amy watson</a>
													<i>jasonb@gmail.com</i>
												</div>
											</li>
											<li>
												
												<figure>
													{/* <img src="images/resources/friend-avatar5.jpg" alt=""> */}
													<span className="status f-online"></span>
												</figure>
												<div className="friendz-meta">
													<a href="time-line.html">daniel warber</a>
													<i>jasonb@gmail.com</i>
												</div>
											</li>
											<li>
												
												<figure>
													{/* <img src="images/resources/friend-avatar2.jpg" alt=""> */}
													<span className="status f-away"></span>
												</figure>
												<div className="friendz-meta">
													<a href="time-line.html">Sarah Loren</a>
													<i>barnes@gmail.com</i>
												</div>
											</li>
										</ul>
										<div className="chat-box">
											<div className="chat-head">
												<span className="status f-online"></span>
												<h6>Bucky Barnes</h6>
												<div className="more">
													<span><i className="ti-more-alt"></i></span>
													<span className="close-mesage"><i className="ti-close"></i></span>
												</div>
											</div>
											<div className="chat-list">
												<ul>
													<li className="me">
														{/* <div className="chat-thumb"><img src="images/resources/chatlist1.html" alt=""></div> */}
														<div className="notification-event">
															<span className="chat-message-item">
																Hi James! Please remember to buy the food for tomorrow! I’m gonna be handling the gifts and Jake’s gonna get the drinks
															</span>
															<span className="notification-date"><time datetime="2004-07-24T18:18" className="entry-date updated">Yesterday at 8:10pm</time></span>
														</div>
													</li>
													<li className="you">
														{/* <div className="chat-thumb"><img src="images/resources/chatlist2.html" alt=""></div> */}
														<div className="notification-event">
															<span className="chat-message-item">
																Hi James! Please remember to buy the food for tomorrow! I’m gonna be handling the gifts and Jake’s gonna get the drinks
															</span>
															<span className="notification-date"><time datetime="2004-07-24T18:18" className="entry-date updated">Yesterday at 8:10pm</time></span>
														</div>
													</li>
													<li className="me">
														<div className="chat-thumb">
                                                            {/* <img src="images/resources/chatlist1.html" alt=""> */}
                                                            </div>
														<div className="notification-event">
															<span className="chat-message-item">
																Hi James! Please remember to buy the food for tomorrow! I’m gonna be handling the gifts and Jake’s gonna get the drinks
															</span>
															<span className="notification-date"><time datetime="2004-07-24T18:18" className="entry-date updated">Yesterday at 8:10pm</time></span>
														</div>
													</li>
												</ul>
												<form className="text-box">
													<textarea placeholder="Post enter to post..."></textarea>
													<div className="add-smiles">
														<span title="add icon" className="em em-expressionless"></span>
													</div>
													<div className="smiles-bunch">
														<i className="em em---1"></i>
														<i className="em em-smiley"></i>
														<i className="em em-anguished"></i>
														<i className="em em-laughing"></i>
														<i className="em em-angry"></i>
														<i className="em em-astonished"></i>
														<i className="em em-blush"></i>
														<i className="em em-disappointed"></i>
														<i className="em em-worried"></i>
														<i className="em em-kissing_heart"></i>
														<i className="em em-rage"></i>
														<i className="em em-stuck_out_tongue"></i>
													</div>
													<button type="submit"></button>
												</form>
											</div>
										</div>
									</div>
								</aside>
							</div>
						</div>	
					</div>
				</div>
			</div>
		</div>	
	</section>
    );
}

export default Newsfeed;