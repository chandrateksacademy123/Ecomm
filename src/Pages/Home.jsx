import React from 'react'

const Home = () => {
  return (
    <div>
        <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="https://marketplace.canva.com/EAFoEJMTGiI/1/0/1600w/canva-beige-aesthetic-new-arrival-fashion-banner-landscape-cNjAcBMeF9s.jpg" class="d-block w-100" alt="..." />
    </div>
    <div class="carousel-item">
      <img src="https://marketplace.canva.com/EAF0XmkzgQA/1/0/1600w/canva-gray-minimalist-new-collection-banner-O7EU5YM_MGU.jpg" class="d-block w-100" alt="..." />
    </div>
    <div class="carousel-item">
      <img src="https://pagefly.io/cdn/shop/articles/The_Complete_Guide_to_Shopify_Banner_Size_with_Best_Practices_3ebd3432-55fe-4ee0-a8fe-91dab3bb8102.png?v=1760062915&width=1640" class="d-block w-100" alt="..." />
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>

    <div className='row mt-5'>
        <div className='col-3  mb-3'>
                <div class="card " style={{width:'100%'}}>
                <img width={'100%'} src="https://rukminim2.flixcart.com/fk-p-flap/760/1020/image/09e5eb4e27b4e4f5.png?q=60" class="card-img-top" alt="..." />
               
                </div>
        </div>
    
        <div className='col-3 mb-3'>
                <div class="card" style={{width:'100%'}}>
                <img width={'100%'} src="https://rukminim2.flixcart.com/fk-p-flap/760/1020/image/13448198f621e40b.png?q=60" class="card-img-top" alt="..." />
               
                </div>
        </div>
    
        <div className='col-3 mb-3'>
                <div class="card" style={{width:'100%'}}>
                <img width={'100%'} src="https://rukminim2.flixcart.com/fk-p-flap/760/1020/image/7629fa9547c1d120.png?q=60" class="card-img-top" alt="..." />
               
                </div>
        </div>
   
        <div className='col-3 mb-3'>
                <div class="card" style={{width:'100%'}}>
                <img width={'100%'} src="https://rukminim2.flixcart.com/fk-p-flap/760/1020/image/75e50a3a8720f8d1.png?q=60" class="card-img-top" alt="..." />
               
                </div>
        </div>
    
       
    </div>


     <div class="container marketing">

    
    <div class="row">
      <div class="col-lg-4">
        <img style={{width:'200px' ,height:'200px'}} className='rounded rounded-circle' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJtdfZp9HW2q0pHWpYjyQf9Zn1IEZQGG6uVQ&s' />

       
        <h2>Heading</h2>
        <p>Some representative placeholder content for the three columns of text below the carousel. This is the first column.</p>
        <p><a class="btn btn-secondary" href="#">View details &raquo;</a></p>
      </div>
      <div class="col-lg-4">
       <img style={{width:'200px' ,height:'200px'}} className='rounded rounded-circle' src=' https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-PIqzX1p7ueIQSi5p29gEtEf165sYb_DhWw&s' />
        <h2>Heading</h2>
        <p>Another exciting bit of representative placeholder content. This time, we've moved on to the second column.</p>
        <p><a class="btn btn-secondary" href="#">View details &raquo;</a></p>
      </div>
      <div class="col-lg-4">
        <img style={{width:'200px' ,height:'200px'}} className='rounded rounded-circle' src='https://img.freepik.com/free-photo/young-businesswoman-smiling-camera_74855-1682.jpg?semt=ais_rp_progressive&w=740&q=80' />
        <h2>Heading</h2>
        <p>And lastly this, the third column of representative placeholder content.</p>
        <p><a class="btn btn-secondary" href="#">View details &raquo;</a></p>
      </div>
    </div>


   

    <hr class="featurette-divider" />

    <div class="row featurette">
      <div class="col-md-7">
        <h2 class="featurette-heading">First featurette heading. <span class="text-muted">It’ll blow your mind.</span></h2>
        <p class="lead">Some great placeholder content for the first featurette here. Imagine some exciting prose here.</p>
      </div>
      <div class="col-md-5">
        {/* <svg class="bd-placeholder-img bd-placeholder-img-lg featurette-image img-fluid mx-auto" width="500" height="500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder: 500x500" preserveAspectRatio="xMidYMid slice" focusable="false"><title>Placeholder</title><rect width="100%" height="100%" fill="#eee"/><text x="50%" y="50%" fill="#aaa" dy=".3em">500x500</text></svg> */}
        <img width={500} height={500} src='https://static.amazon.jobs/business_categories/2/thumbnails/thumbnail-03.jpg?1650899285' />
      </div>
    </div>

    <hr class="featurette-divider" />

    <div class="row featurette">
      <div class="col-md-7 order-md-2" >
        <h2 class="featurette-heading">Oh yeah, it’s that good. <span class="text-muted">See for yourself.</span></h2>
        <p class="lead">Another featurette? Of course. More placeholder content here to give you an idea of how this layout would work with some actual real-world content in place.</p>
      </div>
      <div class="col-md-5 order-md-1">
        {/* <svg class="bd-placeholder-img bd-placeholder-img-lg featurette-image img-fluid mx-auto" width="500" height="500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder: 500x500" preserveAspectRatio="xMidYMid slice" focusable="false"><title>Placeholder</title><rect width="100%" height="100%" fill="#eee"/><text x="50%" y="50%" fill="#aaa" dy=".3em">500x500</text></svg> */}
      <img width={500} height={500}  src='https://m.media-amazon.com/images/G/01/sell/images/ogp/customer-service-ogp.webp'/>
      </div>
    </div>

    <hr class="featurette-divider" />

    <div class="row featurette">
      <div class="col-md-7">
        <h2 class="featurette-heading">And lastly, this one. <span class="text-muted">Checkmate.</span></h2>
        <p class="lead">And yes, this is the last block of representative placeholder content. Again, not really intended to be actually read, simply here to give you a better view of what this would look like with some actual content. Your content.</p>
      </div>
      <div class="col-md-5">
        <svg class="bd-placeholder-img bd-placeholder-img-lg featurette-image img-fluid mx-auto" width="500" height="500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder: 500x500" preserveAspectRatio="xMidYMid slice" focusable="false"><title>Placeholder</title><rect width="100%" height="100%" fill="#eee"/><text x="50%" y="50%" fill="#aaa" dy=".3em">500x500</text></svg>

      </div>
    </div>

    <hr class="featurette-divider" />

   

  </div>


 
  <footer class="container">
    <p class="float-end"><a href="#">Back to top</a></p>
    <p>&copy; 2017–2021 Company, Inc. &middot; <a href="#">Privacy</a> &middot; <a href="#">Terms</a></p>
  </footer>
      
    </div>
  )
}

export default Home
