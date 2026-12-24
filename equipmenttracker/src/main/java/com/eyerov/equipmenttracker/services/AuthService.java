package com.eyerov.equipmenttracker.services;
import com.eyerov.equipmenttracker.dtos.AuthResponseDTO;
import com.eyerov.equipmenttracker.dtos.LoginRequestDTO;
import com.eyerov.equipmenttracker.dtos.RegisterRequestDTO;
import com.eyerov.equipmenttracker.entity.AppUser;
import com.eyerov.equipmenttracker.exceptions.ResourceNotFoundException;
import com.eyerov.equipmenttracker.repository.UserRepository;
import org.springframework.core.io.support.ResourcePatternResolver;
import org.springframework.data.repository.core.support.RepositoryMethodInvocationListener;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.Locale;

@Service

public class AuthService {

    private final UserRepository userRepository ;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();


    public AuthService(UserRepository userRepository, ResourcePatternResolver resourcePatternResolver) {
        this.userRepository = userRepository;

    }

    public String hashPassword(String password){
        return passwordEncoder.encode(password);
    }
    public AuthResponseDTO registerNewUser(RegisterRequestDTO dto){

        String  email = dto.getEmail().trim().toLowerCase(Locale.ROOT);

        if(userRepository.existsByEmail(email)){
            throw new ResponseStatusException(
                    HttpStatus
                            .CONFLICT ,
                    "Email already registered"
            );
        }

        AppUser user  = new AppUser();
        user.setFullName(dto.getFullName().trim());
        user.setEmail(email);
        user.setPassword(hashPassword(dto.getPassword()));

        AppUser newUser = userRepository.save(user);

        return new AuthResponseDTO(
                newUser
        );
    }

    public AuthResponseDTO login(LoginRequestDTO dto){
        String email = dto.getEmail().trim().toLowerCase(Locale.ROOT);

        AppUser user = userRepository.findByEmail(email)
                .orElseThrow(
                        ()->  new ResponseStatusException(
                                HttpStatus.UNAUTHORIZED,
                                "Invalid email"
                        )
                );

        if(!passwordEncoder.matches(dto.getPassword(), user.getPassword())){
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED ,
                    "Invalied password"
            );
        }

        return new  AuthResponseDTO(user) ;
    }
    public AuthResponseDTO getUserById(Long id){

        AppUser user = userRepository.findById(id).
                orElseThrow(
                        ()-> new ResourceNotFoundException("User Not found")

                ) ;
        return new AuthResponseDTO(user) ;
    }

}
