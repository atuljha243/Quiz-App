import React from "react";

function Hero() {
  return (
    <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
      <div className="col-10 col-sm-8 col-lg-6">
        <video
          src="https://videos.ctfassets.net/rvt0uslu5yqp/5bKGkwBBGcEVv48xoJlk45/dfffafc68a60b63d12b95fd429ef38ae/Features_Quiz_small.mp4"
          playsInline
          autoPlay
          muted
          loop
          className="w-100 h-100"
        />
      </div>

      <div className="col-lg-6">
        <h1 className="display-5 fw-bold text-body-emphasis lh-1 mb-3">
          Quiz Maker: Create a quiz to challenge your audience
        </h1>
        <p className="lead">
          Make fun interactive quizzes to test your colleagues’ knowledge,
           run a quiz night with friends, or help students study.
        </p>
        <div className="d-grid gap-2 d-md-flex justify-content-md-start">
          <button
            type="button"
            className="btn btn-primary btn-lg px-4 me-md-2"
          >
            Create Quiz
          </button>
          
        </div>
      </div>
    </div>
  );
}

export default Hero;
