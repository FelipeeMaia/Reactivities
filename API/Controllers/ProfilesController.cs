using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection.Metadata;
using System.Threading.Tasks;
using Application.Profiles.Commands;
using Application.Profiles.DTOs;
using Application.Profiles.Queries;
using Domain;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

public class ProfilesController : BaseApiController
{
    [HttpPost("add-photo")]
    public async Task<ActionResult<Photo>> AddPhoto(IFormFile file)
    {
        return HandleResult(await Mediator.Send(new AddPhoto.Command{file = file}));
    }

    [HttpGet("{userId}/photos")]
    public async Task<ActionResult<List<Photo>>> GetUserPhotosUser(string userId)
    {
        return HandleResult(await Mediator.Send(new GetProfilePhotos.Query{UserId = userId}));
    }

    [HttpDelete("{photoId}/photos")]
    public async Task<ActionResult<Unit>> DeletePhoto(string photoId)
    {
        return HandleResult(await Mediator.Send(new DeletePhoto.Command{PhotoId = photoId}));
    }

    [HttpPut("{photoId}/setMain")]
    public async Task<ActionResult<Unit>> SetMainPhoto(string photoId)
    {
        return HandleResult(await Mediator.Send(new SetMainPhoto.Command{photoId = photoId}));
    }

    [HttpGet("{userId}")]
    public async Task<ActionResult<UserProfile>> GetProfile(string userID)
    {
        return HandleResult(await Mediator.Send(new GetProfile.Query{UserId = userID}));
    }
}
